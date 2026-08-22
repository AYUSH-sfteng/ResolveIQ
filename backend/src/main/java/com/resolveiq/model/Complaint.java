package com.resolveiq.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.Random;

@Entity
@Table(name = "complaints")
public class Complaint {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String trackingId;

    @Column(nullable = false)
    private String studentName;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    @Column(nullable = false)
    private String department;

    @Column(nullable = false)
    private String priority;

    @Column(nullable = false)
    private String status;

    @Column(columnDefinition = "TEXT")
    private String acknowledgmentMessage;

    @Column(columnDefinition = "TEXT")
    private String suggestedAction;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public Complaint() {
    }

    public Complaint(String studentName, String description, String department, String priority, String status, String acknowledgmentMessage, String suggestedAction) {
        this.trackingId = generateRandomTrackingId();
        this.studentName = studentName;
        this.description = description;
        this.department = department;
        this.priority = priority;
        this.status = status != null ? status : "Pending";
        this.acknowledgmentMessage = acknowledgmentMessage;
        this.suggestedAction = suggestedAction;
        this.createdAt = LocalDateTime.now();
    }

    public Complaint(String trackingId, String studentName, String description, String department, String priority, String status, String acknowledgmentMessage, String suggestedAction) {
        this.trackingId = trackingId != null ? trackingId : generateRandomTrackingId();
        this.studentName = studentName;
        this.description = description;
        this.department = department;
        this.priority = priority;
        this.status = status != null ? status : "Pending";
        this.acknowledgmentMessage = acknowledgmentMessage;
        this.suggestedAction = suggestedAction;
        this.createdAt = LocalDateTime.now();
    }

    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
        if (this.status == null) {
            this.status = "Pending";
        }
        if (this.trackingId == null || this.trackingId.trim().isEmpty()) {
            this.trackingId = generateRandomTrackingId();
        }
    }

    public static String generateRandomTrackingId() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        StringBuilder sb = new StringBuilder("RQ-");
        Random random = new Random();
        for (int i = 0; i < 6; i++) {
            sb.append(chars.charAt(random.nextInt(chars.length())));
        }
        return sb.toString();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTrackingId() {
        return trackingId;
    }

    public void setTrackingId(String trackingId) {
        this.trackingId = trackingId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getAcknowledgmentMessage() {
        return acknowledgmentMessage;
    }

    public void setAcknowledgmentMessage(String acknowledgmentMessage) {
        this.acknowledgmentMessage = acknowledgmentMessage;
    }

    public String getSuggestedAction() {
        return suggestedAction;
    }

    public void setSuggestedAction(String suggestedAction) {
        this.suggestedAction = suggestedAction;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
