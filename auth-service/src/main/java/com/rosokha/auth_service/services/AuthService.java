package com.rosokha.auth_service.services;

import com.rosokha.auth_service.exception.EmailAlreadyExistsException;
import com.rosokha.auth_service.model.User;
import com.rosokha.auth_service.model.UserRole;
import com.rosokha.auth_service.model.dto.*;
import com.rosokha.auth_service.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
@Transactional
@Slf4j
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final RefreshTokenService refreshTokenService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       AuthenticationManager authenticationManager,
                       RefreshTokenService refreshTokenService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
        this.refreshTokenService = refreshTokenService;
    }

    public ResponseEntity<TokenResponse> login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        log.info("Login attempt for email={}", email);

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword()));

        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> {
                    log.warn("Login failed: User with email={} not found after authentication", email);
                    return new BadCredentialsException("User with email " + email + " not found");
                });

        String refreshToken = refreshTokenService.create(user);

        String accessToken = jwtService.generateToken(user);
        TokenResponse response = TokenResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(jwtService.getAccessTtlSeconds())
                .build();

        return ResponseEntity.ok(response);
    }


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

    public ResponseEntity<TokenResponse> refresh(RefreshRequest request) {
        log.info("Refreshing tokens");
        RefreshTokenService.Rotation rotation = refreshTokenService.rotate(request.getRefreshToken());
        User user = rotation.user();
        String newRefreshToken = rotation.newRefreshToken();


        String accessToken = jwtService.generateToken(user);

        TokenResponse response = TokenResponse.builder()
                .accessToken(accessToken)
                .refreshToken(newRefreshToken)
                .tokenType("Bearer")
                .expiresIn(jwtService.getAccessTtlSeconds())
                .build();

        return ResponseEntity.ok(response);
    }

    public ResponseEntity<MeResponse> getMe() {
        log.info("Fetching current user profile");
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> {
                    log.warn("Fetching profile failed: User with email={} not found", email);
                    return new BadCredentialsException("User with email " + email + " not found");
                });

        MeResponse response = MeResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .phone(user.getPhone())
                .avatarUrl(user.getAvatarUrl())
                .address(user.getAddress())
                .role(user.getRole())
                .active(user.isActive())
                .createdAt(user.getCreatedAt())
                .build();

        return ResponseEntity.ok(response);
    }

    public ResponseEntity<Void> logout(RefreshRequest request) {
        log.info("Logging out");
        refreshTokenService.revoke(request.getRefreshToken());
        return ResponseEntity.noContent().build();
    }
}
