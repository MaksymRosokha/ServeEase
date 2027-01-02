package com.rosokha.auth_service.services;

import com.rosokha.auth_service.exception.EmailAlreadyExistsException;
import com.rosokha.auth_service.exception.InvalidAvatarException;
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
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.Locale;
import java.util.Objects;

@Service
@Transactional
@Slf4j
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final RefreshTokenService refreshTokenService;
    private final AvatarStorageService avatarStorageService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       AuthenticationManager authenticationManager,
                       RefreshTokenService refreshTokenService,
                       AvatarStorageService avatarStorageService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
        this.refreshTokenService = refreshTokenService;
        this.avatarStorageService = avatarStorageService;
    }

    public ResponseEntity<TokenResponse> login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        log.info("Login attempt: email={}", email);

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(email, request.getPassword()));
        } catch (AuthenticationException exception) {
            log.warn("Login failed: email={}, reason={}", email, exception.getClass().getSimpleName());
            throw exception;
        }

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

        log.info("Login successful: userId={}, role={}", user.getId(), user.getRole());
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
                .phone(normalizeOptional(request.getPhone()))
                .role(UserRole.CUSTOMER)
                .build();
        User savedUser = userRepository.save(newUser);
        log.info("Customer registered: userId={}, email={}", savedUser.getId(), savedUser.getEmail());
        CustomerResponse response = new CustomerResponse(savedUser.getEmail(), savedUser.getFullName(), savedUser.getPhone(), savedUser.getRole());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    private String normalizeOptional(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value.trim();
    }

//    public ResponseEntity<ProviderResponse> registerProvider(RegisterProviderRequest request) {
//        log.info("Registering provider with email={}", request.getEmail());
//    }

    public ResponseEntity<TokenResponse> refresh(RefreshRequest request) {
        log.info("Refresh token rotation requested");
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

        log.info("Tokens refreshed: userId={}, role={}", user.getId(), user.getRole());
        return ResponseEntity.ok(response);
    }

    public ResponseEntity<MeResponse> getMe() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        log.debug("Fetching current user profile: email={}", email);
        User user = findCurrentUser(email, "Fetching profile");
        log.debug("Profile loaded: userId={}", user.getId());
        return ResponseEntity.ok(toMeResponse(user));
    }

    public ResponseEntity<MeResponse> updateMe(UpdateMeRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        log.info("Updating current user profile: email={}", email);
        User user = findCurrentUser(email, "Updating profile");

        user.setFullName(request.getFullName().trim());
        if (request.getPhone() != null) {
            user.setPhone(normalizeOptional(request.getPhone()));
        }
        if (request.getAddress() != null) {
            user.setAddress(normalizeOptional(request.getAddress()));
        }

        String previousAvatarUrl = user.getAvatarUrl();
        if (request.getAvatarUrl() != null) {
            String requestedAvatarUrl = normalizeOptional(request.getAvatarUrl());
            if (requestedAvatarUrl == null) {
                user.setAvatarUrl(null);
            } else if (!avatarStorageService.existsByUrl(requestedAvatarUrl)) {
                throw new InvalidAvatarException("Avatar file not found");
            } else {
                user.setAvatarUrl(requestedAvatarUrl);
            }
        }

        User updatedUser = userRepository.save(user);
        if (!Objects.equals(previousAvatarUrl, updatedUser.getAvatarUrl())) {
            avatarStorageService.deleteIfManaged(previousAvatarUrl);
        }

        log.info("Profile updated: userId={}", updatedUser.getId());
        return ResponseEntity.ok(toMeResponse(updatedUser));
    }

    public ResponseEntity<AvatarUploadResponse> uploadAvatar(MultipartFile file) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = findCurrentUser(email, "Uploading avatar");

        String avatarUrl = avatarStorageService.store(user.getId(), file);
        log.info("Avatar uploaded: userId={}, avatarUrl={}", user.getId(), avatarUrl);

        return ResponseEntity.ok(AvatarUploadResponse.builder()
                .avatarUrl(avatarUrl)
                .build());
    }

    private User findCurrentUser(String email, String action) {
        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> {
                    log.warn("{} failed: User with email={} not found", action, email);
                    return new BadCredentialsException("User with email " + email + " not found");
                });
    }

    private MeResponse toMeResponse(User user) {
        return MeResponse.builder()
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
    }

    public ResponseEntity<Void> logout(RefreshRequest request) {
        log.info("Logout requested");
        refreshTokenService.revoke(request.getRefreshToken());
        log.info("Logout completed");
        return ResponseEntity.noContent().build();
    }
}
