package com.resolveiq.dto;

public class CreateComplaintRequest {
    private String studentName;
    private String description;

    public CreateComplaintRequest() {
    }

    public CreateComplaintRequest(String studentName, String description) {
        this.studentName = studentName;
        this.description = description;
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
}
