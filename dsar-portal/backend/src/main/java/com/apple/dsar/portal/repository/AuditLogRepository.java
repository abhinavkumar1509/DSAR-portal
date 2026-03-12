package com.apple.dsar.portal.repository;

import com.apple.dsar.portal.dao.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
    List<AuditLog> findByRequestId(Long requestId);
}