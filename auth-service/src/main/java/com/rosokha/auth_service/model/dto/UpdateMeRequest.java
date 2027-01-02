package com.rosokha.auth_service.model.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
@Builder
public class UpdateMeRequest {
    @NotBlank(message = "The full name is mandatory")
    @Size(min = 3, max = 160, message = "The full name must be between 3 and 160 characters long")
    private String fullName;

    @Size(max = 40, message = "The phone number must be at most 40 characters long")
    private String phone;

    @Size(max = 160, message = "The address must be at most 160 characters long")
    private String address;

    @Size(max = 2048, message = "The avatar must be at most 2048 characters long")
    private String avatarUrl;
}
