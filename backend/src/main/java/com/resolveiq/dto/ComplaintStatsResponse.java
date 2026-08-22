package com.resolveiq.dto;

import java.util.Map;

public class ComplaintStatsResponse {
    private long total;
    private Map<String, Long> byStatus;
    private Map<String, Long> byDepartment;

    public ComplaintStatsResponse() {
    }

    public ComplaintStatsResponse(long total, Map<String, Long> byStatus, Map<String, Long> byDepartment) {
        this.total = total;
        this.byStatus = byStatus;
        this.byDepartment = byDepartment;
    }

    public long getTotal() {
        return total;
    }

    public void setTotal(long total) {
        this.total = total;
    }

    public Map<String, Long> getByStatus() {
        return byStatus;
    }

    public void setByStatus(Map<String, Long> byStatus) {
        this.byStatus = byStatus;
    }

    public Map<String, Long> getByDepartment() {
        return byDepartment;
    }

    public void setByDepartment(Map<String, Long> byDepartment) {
        this.byDepartment = byDepartment;
    }
}
