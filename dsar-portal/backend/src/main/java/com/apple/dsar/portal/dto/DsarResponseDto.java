package com.apple.dsar.portal.dto;

import com.apple.dsar.portal.constants.RequestStatus;
import com.apple.dsar.portal.constants.RequestType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class DsarResponseDto {

    private Long id;
    private String customerName;
    private String email;
    private RequestType requestType;
    private String description;
    private RequestStatus status;
    private String submittedBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}