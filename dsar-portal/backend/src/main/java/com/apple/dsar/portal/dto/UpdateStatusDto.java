package com.apple.dsar.portal.dto;

import com.apple.dsar.portal.constants.RequestStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UpdateStatusDto {

    @NotNull
    private RequestStatus status;
}