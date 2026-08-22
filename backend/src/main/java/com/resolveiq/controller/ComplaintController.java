package com.resolveiq.controller;

import com.resolveiq.dto.CreateComplaintRequest;
import com.resolveiq.dto.UpdateStatusRequest;
import com.resolveiq.dto.ComplaintStatsResponse;
import com.resolveiq.model.Complaint;
import com.resolveiq.service.ComplaintService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    public ResponseEntity<Complaint> createComplaint(@RequestBody CreateComplaintRequest request) {
        Complaint created = complaintService.createComplaint(request);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<Complaint>> getComplaints(
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String status) {
        List<Complaint> complaints = complaintService.getComplaints(department, status);
        return ResponseEntity.ok(complaints);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Complaint> getComplaintById(@PathVariable Long id) {
        return complaintService.getComplaintById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/track/{trackingId}")
    public ResponseEntity<?> getComplaintByTrackingId(@PathVariable String trackingId) {
        Optional<Complaint> found = complaintService.getComplaintByTrackingId(trackingId);
        if (found.isPresent()) {
            return ResponseEntity.ok(found.get());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "No grievance found with Tracking ID: " + trackingId));
        }
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Complaint> updateStatus(
            @PathVariable Long id,
            @RequestBody UpdateStatusRequest request) {
        Complaint updated = complaintService.updateStatus(id, request.getStatus());
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/stats")
    public ResponseEntity<ComplaintStatsResponse> getStats() {
        ComplaintStatsResponse stats = complaintService.getStats();
        return ResponseEntity.ok(stats);
    }
}
