package com.apple.dsar.portal.service;

import com.apple.dsar.portal.dao.DsarRequest;
import com.apple.dsar.portal.dto.CreateDsarRequestDto;
import com.apple.dsar.portal.dto.DsarResponseDto;
import com.apple.dsar.portal.constants.RequestStatus;
import com.apple.dsar.portal.repository.DsarRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DsarService {

    private final DsarRequestRepository dsarRequestRepository;
    private final AuditLogService auditLogService;

    public DsarResponseDto createRequest(CreateDsarRequestDto dto, String username) {
        DsarRequest request = DsarRequest.builder()
                .customerName(dto.getCustomerName())
                .email(dto.getEmail())
                .requestType(dto.getRequestType())
                .description(dto.getDescription())
                .status(RequestStatus.PENDING)
                .submittedBy(username)
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();

        DsarRequest saved = dsarRequestRepository.save(request);

        auditLogService.log(
                "REQUEST_CREATED",
                username,
                saved.getId(),
                "Request created with type " + saved.getRequestType()
        );

        return toDto(saved);
    }

    public List<DsarResponseDto> getRequestsByUser(String username) {
        return dsarRequestRepository.findBySubmittedBy(username)
                .stream()
                .map(this::toDto)
                .toList();
    }

    public List<DsarResponseDto> getAllRequests() {
        return dsarRequestRepository.findAll()
                .stream()
                .map(this::toDto)
                .toList();
    }

    public DsarResponseDto updateStatus(Long id, RequestStatus status, String adminUsername) {
        DsarRequest request = dsarRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found with id: " + id));

        request.setStatus(status);
        request.setUpdatedAt(LocalDateTime.now());

        DsarRequest saved = dsarRequestRepository.save(request);

        auditLogService.log(
                "REQUEST_STATUS_UPDATED",
                adminUsername,
                saved.getId(),
                "Status changed to " + status
        );

        return toDto(saved);
    }

    private DsarResponseDto toDto(DsarRequest request) {
        return DsarResponseDto.builder()
                .id(request.getId())
                .customerName(request.getCustomerName())
                .email(request.getEmail())
                .requestType(request.getRequestType())
                .description(request.getDescription())
                .status(request.getStatus())
                .submittedBy(request.getSubmittedBy())
                .createdAt(request.getCreatedAt())
                .updatedAt(request.getUpdatedAt())
                .build();
    }
}