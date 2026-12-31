package com.rosokha.auth_service.model.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class RefreshRequest {
    @NotBlank(message = "The refresh token is mandatory")
    private String refreshToken;
}
