package com.rosokha.auth_service.model.dto;

import com.rosokha.auth_service.model.UserRole;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class ProviderResponse{
    private String email;
    private String fullName;
    private String phone;
    private UserRole role;
    private String serviceArea;
}
