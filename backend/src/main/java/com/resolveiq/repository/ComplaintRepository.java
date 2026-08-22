package com.resolveiq.repository;

import com.resolveiq.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    List<Complaint> findAllByOrderByCreatedAtDesc();

    Optional<Complaint> findByTrackingId(String trackingId);

    @Query("SELECT c FROM Complaint c WHERE " +
           "(:department IS NULL OR c.department = :department) AND " +
           "(:status IS NULL OR c.status = :status) " +
           "ORDER BY c.createdAt DESC")
    List<Complaint> findByDepartmentAndStatus(
            @Param("department") String department,
            @Param("status") String status);

    long countByStatus(String status);
    
    long countByDepartment(String department);
}
