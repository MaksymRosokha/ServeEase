package com.rosokha.auth_service.model.dto;

import com.rosokha.auth_service.model.UserRole;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.OffsetDateTime;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class MeResponse {
    private UUID id;
    private String fullName;
    private String email;
    private String phone;
    private String address;
    private String avatarUrl;
    private boolean active;
    private UserRole role;
    private OffsetDateTime createdAt;
}
