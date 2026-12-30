package com.rosokha.auth_service.model;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

public enum UserRole {
    CUSTOMER,
    PROVIDER,
    ADMIN;

    public SimpleGrantedAuthority toAuthority() {
        return new SimpleGrantedAuthority("ROLE_" + name());
    }
}
