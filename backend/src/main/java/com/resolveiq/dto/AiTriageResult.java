package com.resolveiq.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class AiTriageResult {
    private String department;
    private String priority;
    
    @JsonProperty("acknowledgment")
    private String acknowledgmentMessage;

    @JsonProperty("suggestedAction")
    private String suggestedAction;

    public AiTriageResult() {
    }

    public AiTriageResult(String department, String priority, String acknowledgmentMessage, String suggestedAction) {
        this.department = department;
        this.priority = priority;
        this.acknowledgmentMessage = acknowledgmentMessage;
        this.suggestedAction = suggestedAction;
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

    public String getAcknowledgmentMessage() {
        return acknowledgmentMessage;
    }

    public void setAcknowledgmentMessage(String acknowledgmentMessage) {
        this.acknowledgmentMessage = acknowledgmentMessage;
    }

    @JsonProperty("acknowledgmentMessage")
    public void setAcknowledgmentMessageAlias(String acknowledgmentMessage) {
        this.acknowledgmentMessage = acknowledgmentMessage;
    }

    public String getSuggestedAction() {
        return suggestedAction;
    }

    public void setSuggestedAction(String suggestedAction) {
        this.suggestedAction = suggestedAction;
    }
}
