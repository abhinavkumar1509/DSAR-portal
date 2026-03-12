package com.apple.dsar.portal.dto;

import com.apple.dsar.portal.constants.RequestType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateDsarRequestDto {

    @NotBlank
    private String customerName;

    @NotBlank
    @Email
    private String email;

    @NotNull
    private RequestType requestType;

    @NotBlank
    private String description;
}