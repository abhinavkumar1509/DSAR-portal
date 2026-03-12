package com.apple.dsar.portal.dao;


import com.apple.dsar.portal.constants.RequestStatus;
import com.apple.dsar.portal.constants.RequestType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "dsar_requests")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DsarRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String customerName;
    private String email;

    @Enumerated(EnumType.STRING)
    private RequestType requestType;

    @Column(length = 1000)
    private String description;

    @Enumerated(EnumType.STRING)
    private RequestStatus status;

    private String submittedBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}