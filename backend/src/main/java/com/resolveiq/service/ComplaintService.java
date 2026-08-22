package com.resolveiq.service;

import com.resolveiq.dto.AiTriageResult;
import com.resolveiq.dto.CreateComplaintRequest;
import com.resolveiq.dto.ComplaintStatsResponse;
import com.resolveiq.model.Complaint;
import com.resolveiq.repository.ComplaintRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final AiTriageService aiTriageService;

    public ComplaintService(ComplaintRepository complaintRepository, AiTriageService aiTriageService) {
        this.complaintRepository = complaintRepository;
        this.aiTriageService = aiTriageService;
    }

    @Transactional
    public Complaint createComplaint(CreateComplaintRequest request) {
        AiTriageResult triage = aiTriageService.triageComplaint(request.getDescription());

        Complaint complaint = new Complaint(
                request.getStudentName(),
                request.getDescription(),
                triage.getDepartment(),
                triage.getPriority(),
                "Pending",
                triage.getAcknowledgmentMessage(),
                triage.getSuggestedAction()
        );

        return complaintRepository.save(complaint);
    }

    public List<Complaint> getComplaints(String department, String status) {
        String deptParam = (department != null && !department.trim().isEmpty() && !"ALL".equalsIgnoreCase(department)) ? department.trim() : null;
        String statusParam = (status != null && !status.trim().isEmpty() && !"ALL".equalsIgnoreCase(status)) ? status.trim() : null;

        if (deptParam == null && statusParam == null) {
            return complaintRepository.findAllByOrderByCreatedAtDesc();
        }

        return complaintRepository.findByDepartmentAndStatus(deptParam, statusParam);
    }

    public Optional<Complaint> getComplaintById(Long id) {
        return complaintRepository.findById(id);
    }

    public Optional<Complaint> getComplaintByTrackingId(String trackingId) {
        if (trackingId == null || trackingId.trim().isEmpty()) {
            return Optional.empty();
        }
        return complaintRepository.findByTrackingId(trackingId.trim().toUpperCase());
    }

    @Transactional
    public Complaint updateStatus(Long id, String status) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found with id: " + id));
        
        complaint.setStatus(status);
        return complaintRepository.save(complaint);
    }

    public ComplaintStatsResponse getStats() {
        List<Complaint> all = complaintRepository.findAll();
        long total = all.size();

        Map<String, Long> byStatus = new LinkedHashMap<>();
        byStatus.put("Pending", 0L);
        byStatus.put("In Progress", 0L);
        byStatus.put("Resolved", 0L);

        Map<String, Long> byDepartment = new LinkedHashMap<>();
        byDepartment.put("Hostel", 0L);
        byDepartment.put("Mess", 0L);
        byDepartment.put("Academics", 0L);
        byDepartment.put("Infrastructure", 0L);
        byDepartment.put("Other", 0L);

        for (Complaint c : all) {
            if (c.getStatus() != null) {
                byStatus.put(c.getStatus(), byStatus.getOrDefault(c.getStatus(), 0L) + 1);
            }
            if (c.getDepartment() != null) {
                byDepartment.put(c.getDepartment(), byDepartment.getOrDefault(c.getDepartment(), 0L) + 1);
            }
        }

        return new ComplaintStatsResponse(total, byStatus, byDepartment);
    }
}
