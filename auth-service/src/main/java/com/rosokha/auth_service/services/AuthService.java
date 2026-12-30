package com.rosokha.auth_service.services;

import com.rosokha.auth_service.exception.EmailAlreadyExistsException;
import com.rosokha.auth_service.model.User;
import com.rosokha.auth_service.model.UserRole;
import com.rosokha.auth_service.model.dto.*;
import com.rosokha.auth_service.repository.RefreshTokenRepository;
import com.rosokha.auth_service.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
@Transactional
@Slf4j
public class AuthService {
    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, RefreshTokenRepository refreshTokenRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
    }

//    public ResponseEntity<TokenResponse> login(LoginRequest request) {
//        log.info("Login attempt for email={}", request.getEmail());
//    }


    public ResponseEntity<CustomerResponse> registerCustomer(RegisterCustomerRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        log.info("Registering customer with email={}", email);

        if(userRepository.existsByEmailIgnoreCase(email)) {
            throw new EmailAlreadyExistsException(email);
        }

        String encodedPassword = passwordEncoder.encode(request.getPassword());
        User newUser = User.builder()
                .email(email)
                .fullName(request.getFullName().trim())
                .passwordHash(encodedPassword)
                .phone(normalizePhone(request.getPhone()))
                .role(UserRole.CUSTOMER)
                .build();
        userRepository.save(newUser);
        log.info("Customer registered successfully with email={}", email);
        CustomerResponse response = new CustomerResponse(newUser.getEmail(), newUser.getFullName(), newUser.getPhone(), newUser.getRole());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    private String normalizePhone(String phone) {
        if (phone == null || phone.isBlank()) {
            return null;
        }
        return phone.trim();
    }

//    public ResponseEntity<ProviderResponse> registerProvider(RegisterProviderRequest request) {
//        log.info("Registering provider with email={}", request.getEmail());
//    }
//
//    public ResponseEntity<TokenResponse> refresh(RefreshRequest request) {
//        log.info("Refreshing tokens");
//    }
//
//    public ResponseEntity<MeResponse> getMe() {
//        log.info("Fetching current user profile");
//    }
//
//    public ResponseEntity<Void> logout() {
//        log.info("Logging out");
//    }
}
