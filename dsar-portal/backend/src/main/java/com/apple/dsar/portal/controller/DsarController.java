package com.apple.dsar.portal.controller;

import com.apple.dsar.portal.dao.AuditLog;
import com.apple.dsar.portal.dto.CreateDsarRequestDto;
import com.apple.dsar.portal.dto.DsarResponseDto;
import com.apple.dsar.portal.dto.UpdateStatusDto;
import com.apple.dsar.portal.service.AuditLogService;
import com.apple.dsar.portal.service.DsarService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/dsar")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class DsarController {

    private final DsarService dsarService;
    private final AuditLogService auditLogService;

    @PostMapping("/requests")
    public DsarResponseDto createRequest(
            @Valid @RequestBody CreateDsarRequestDto dto,
            Authentication authentication
    ) {
        String username = authentication.getName();
        log.info("user: {}", username);
        return dsarService.createRequest(dto, username);
    }

    @GetMapping("/requests/my")
    public List<DsarResponseDto> getMyRequests(Authentication authentication) {
        String username = authentication.getName();
        log.info("user: {}", username);
        return dsarService.getRequestsByUser(username);
    }

    @GetMapping("/requests")
    public List<DsarResponseDto> getAllRequests() {
        return dsarService.getAllRequests();
    }

    @PutMapping("/requests/{id}/status")
    public DsarResponseDto updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStatusDto dto,
            Authentication authentication
    ) {
        String username = authentication.getName();
        return dsarService.updateStatus(id, dto.getStatus(), username);
    }

    @GetMapping("/audit-logs")
    public List<AuditLog> getAuditLogs() {
        return auditLogService.getAllLogs();
    }

    @GetMapping("/audit-logs/{requestId}")
    public List<AuditLog> getLogsByRequestId(@PathVariable Long requestId) {
        return auditLogService.getLogsByRequestId(requestId);
    }
}