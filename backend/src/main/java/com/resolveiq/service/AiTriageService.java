package com.resolveiq.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.resolveiq.dto.AiTriageResult;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.Duration;
import java.util.*;

@Service
public class AiTriageService {

    private static final Logger log = LoggerFactory.getLogger(AiTriageService.class);

    private final WebClient webClient;
    private final ObjectMapper objectMapper;

    @Value("${gemini.api.key:}")
    private String apiKey;

    @Value("${gemini.api.url:https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent}")
    private String apiUrl;

    private static final Set<String> VALID_DEPARTMENTS = Set.of("Hostel", "Mess", "Academics", "Infrastructure", "Other");
    private static final Set<String> VALID_PRIORITIES = Set.of("Low", "Medium", "High", "Critical");

    public AiTriageService(WebClient.Builder webClientBuilder, ObjectMapper objectMapper) {
        this.webClient = webClientBuilder.build();
        this.objectMapper = objectMapper;
    }

    public AiTriageResult triageComplaint(String description) {
        if (description == null || description.trim().isEmpty()) {
            return getFallbackTriage("Empty description provided.");
        }

        if (apiKey != null && !apiKey.trim().isEmpty()) {
            try {
                AiTriageResult result = callGeminiApi(description);
                if (result != null && validateResult(result)) {
                    return result;
                }
            } catch (Exception e) {
                log.warn("Gemini API call failed or timed out: {}. Using intelligent fallback.", e.getMessage());
            }
        }

        // Rule-based smart fallback when API key is missing or call fails
        return getRuleBasedFallback(description);
    }

    private AiTriageResult callGeminiApi(String description) throws Exception {
        String prompt = "You are a campus grievance triage assistant. Given a student's complaint, " +
                "respond ONLY with valid JSON, no extra text, in this exact shape:\n" +
                "{\n" +
                "  \"department\": one of [\"Hostel\",\"Mess\",\"Academics\",\"Infrastructure\",\"Other\"],\n" +
                "  \"priority\": one of [\"Low\",\"Medium\",\"High\",\"Critical\"],\n" +
                "  \"acknowledgment\": a short, warm, one-sentence message reassuring the student their issue is being handled,\n" +
                "  \"suggestedAction\": a short actionable next step for resolving this issue\n" +
                "}\n" +
                "Complaint: " + description;

        Map<String, Object> requestBody = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(
                                Map.of("text", prompt)
                        ))
                )
        );

        String fullUrl = apiUrl + "?key=" + apiKey;

        String rawResponse = webClient.post()
                .uri(fullUrl)
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block(Duration.ofSeconds(6));

        if (rawResponse == null || rawResponse.isEmpty()) {
            return null;
        }

        JsonNode root = objectMapper.readTree(rawResponse);
        JsonNode candidates = root.path("candidates");
        if (candidates.isArray() && candidates.size() > 0) {
            String text = candidates.get(0).path("content").path("parts").get(0).path("text").asText();
            return parseJsonText(text);
        }

        return null;
    }

    private AiTriageResult parseJsonText(String text) {
        if (text == null) return null;

        String cleaned = text.trim();
        // Remove markdown code fences if present
        if (cleaned.startsWith("```")) {
            cleaned = cleaned.replaceAll("^```[a-zA-Z]*\\n?", "").replaceAll("```$", "").trim();
        }

        try {
            JsonNode node = objectMapper.readTree(cleaned);
            String department = node.path("department").asText("Other");
            String priority = node.path("priority").asText("Medium");
            String ack = node.has("acknowledgment") ? node.path("acknowledgment").asText() :
                         node.has("acknowledgmentMessage") ? node.path("acknowledgmentMessage").asText() :
                         "Thank you for reaching out. We have logged your complaint and our campus resolution team is addressing it promptly.";
            String action = node.has("suggestedAction") ? node.path("suggestedAction").asText() :
                            "Dispatch relevant department personnel for on-site inspection and issue resolution.";

            return new AiTriageResult(department, priority, ack, action);
        } catch (Exception e) {
            log.warn("Failed to parse AI JSON response: {}", e.getMessage());
            return null;
        }
    }

    private boolean validateResult(AiTriageResult result) {
        if (result.getDepartment() == null || !VALID_DEPARTMENTS.contains(result.getDepartment())) {
            result.setDepartment("Other");
        }
        if (result.getPriority() == null || !VALID_PRIORITIES.contains(result.getPriority())) {
            result.setPriority("Medium");
        }
        if (result.getAcknowledgmentMessage() == null || result.getAcknowledgmentMessage().trim().isEmpty()) {
            result.setAcknowledgmentMessage("Thank you for submitting your grievance. Our team has received your report and is working on it.");
        }
        if (result.getSuggestedAction() == null || result.getSuggestedAction().trim().isEmpty()) {
            result.setSuggestedAction("Assign relevant department team to inspect and resolve this issue promptly.");
        }
        return true;
    }

    private AiTriageResult getRuleBasedFallback(String description) {
        String text = description.toLowerCase();

        String department = "Other";
        String priority = "Medium";

        // Department matching
        if (text.contains("hostel") || text.contains("room") || text.contains("bed") || text.contains("warden") || text.contains("roommate") || text.contains("bathroom") || text.contains("washroom")) {
            department = "Hostel";
        } else if (text.contains("mess") || text.contains("food") || text.contains("canteen") || text.contains("meal") || text.contains("dinner") || text.contains("lunch") || text.contains("breakfast") || text.contains("cockroach") || text.contains("hygiene")) {
            department = "Mess";
        } else if (text.contains("exam") || text.contains("grade") || text.contains("professor") || text.contains("faculty") || text.contains("marks") || text.contains("attendance") || text.contains("course") || text.contains("assignment") || text.contains("lecture") || text.contains("projector")) {
            department = "Academics";
        } else if (text.contains("wifi") || text.contains("internet") || text.contains("water") || text.contains("ac ") || text.contains("air conditioner") || text.contains("fan") || text.contains("electricity") || text.contains("lift") || text.contains("elevator") || text.contains("light") || text.contains("leak")) {
            department = "Infrastructure";
        }

        // Priority matching
        if (text.contains("urgent") || text.contains("emergency") || text.contains("hazard") || text.contains("fire") || text.contains("electric shock") || text.contains("spark") || text.contains("severe") || text.contains("flooding") || text.contains("overflowing") || text.contains("broken glass")) {
            priority = "Critical";
        } else if (text.contains("no water") || text.contains("no power") || text.contains("spoiled") || text.contains("fungus") || text.contains("cheating") || text.contains("leak") || text.contains("not working") || text.contains("fail")) {
            priority = "High";
        } else if (text.contains("slow") || text.contains("noisy") || text.contains("cold food") || text.contains("dirty")) {
            priority = "Medium";
        } else {
            priority = "Low";
        }

        String ack = switch (department) {
            case "Hostel" -> "Thank you for notifying hostel maintenance; your room request has been registered and assigned to the warden team.";
            case "Mess" -> "We deeply apologize for the dining experience; the mess quality committee has been notified to investigate and resolve this immediately.";
            case "Academics" -> "Your academic grievance has been received and escalated to the department coordinator for quick review.";
            case "Infrastructure" -> "Thanks for reporting this campus infrastructure issue; our facilities and maintenance squad is on it.";
            default -> "Thank you for reaching out to ResolveIQ; your grievance has been logged and assigned to the appropriate student welfare officer.";
        };

        String suggestedAction = switch (department) {
            case "Hostel" -> "Dispatch resident hostel warden and maintenance staff to inspect the reported room/facility and execute required repairs.";
            case "Mess" -> "Initiate immediate kitchen sanitation audit, halt affected food batch distribution, and review supplier quality controls.";
            case "Academics" -> "Contact department chairperson and course instructor to expedite evaluation processing and grade portal updates.";
            case "Infrastructure" -> "Issue high-priority work order to campus facilities engineering team for immediate technical inspection and repair.";
            default -> "Assign student welfare officer to contact student directly and route complaint to specialized administrative unit.";
        };

        return new AiTriageResult(department, priority, ack, suggestedAction);
    }

    private AiTriageResult getFallbackTriage(String reason) {
        return new AiTriageResult("Other", "Medium", "Thank you for submitting your grievance. Our team has received your report and is looking into it.", "Contact student welfare office to gather additional details.");
    }
}
