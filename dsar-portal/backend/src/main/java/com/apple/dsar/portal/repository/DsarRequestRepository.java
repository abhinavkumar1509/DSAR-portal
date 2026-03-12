package com.apple.dsar.portal.repository;

import com.apple.dsar.portal.dao.DsarRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DsarRequestRepository extends JpaRepository<DsarRequest, Long> {
    List<DsarRequest> findBySubmittedBy(String submittedBy);
}