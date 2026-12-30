package com.rosokha.auth_service.controller;

import com.rosokha.auth_service.model.dto.*;
import com.rosokha.auth_service.services.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication", description = "User registration, authentication and token management")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

//    @Operation(
//            summary = "Log in",
//            description = "Authenticates a user by email and password and returns access and refresh tokens."
//    )
//    @ApiResponses({
//            @ApiResponse(responseCode = "200", description = "Login successful"),
//            @ApiResponse(responseCode = "400", description = "Validation failed"),
//            @ApiResponse(responseCode = "401", description = "Invalid email or password")
//    })
//    @PostMapping("/login")
//    public ResponseEntity<TokenResponse> login(@RequestBody LoginRequest request) {
//        return authService.login(request);
//    }

    @Operation(
            summary = "Register a customer",
            description = "Creates a new user account with the CUSTOMER role."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Customer registered successfully"),
            @ApiResponse(responseCode = "400", description = "Validation failed"),
            @ApiResponse(responseCode = "409", description = "Email is already registered")
    })
    @PostMapping("/register/customer")
    public ResponseEntity<CustomerResponse> registerCustomer(
            @Valid @RequestBody RegisterCustomerRequest request) {
        return authService.registerCustomer(request);
    }

//    @Operation(
//            summary = "Register a provider",
//            description = "Creates a new provider account and stores provider profile data for approval."
//    )
//    @ApiResponses({
//            @ApiResponse(responseCode = "201", description = "Provider registered successfully"),
//            @ApiResponse(responseCode = "400", description = "Validation failed"),
//            @ApiResponse(responseCode = "409", description = "Email is already registered")
//    })
//    @PostMapping("/register/provider")
//    public ResponseEntity<ProviderResponse> registerProvider(@RequestBody RegisterProviderRequest request) {
//        return authService.registerProvider(request);
//    }
//
//    @Operation(
//            summary = "Refresh tokens",
//            description = "Exchanges a valid refresh token for a new access token and a rotated refresh token."
//    )
//    @ApiResponses({
//            @ApiResponse(responseCode = "200", description = "Tokens refreshed successfully"),
//            @ApiResponse(responseCode = "400", description = "Validation failed"),
//            @ApiResponse(responseCode = "401", description = "Invalid, expired or revoked refresh token")
//    })
//    @PostMapping("/refresh")
//    public ResponseEntity<TokenResponse> refresh(@RequestBody RefreshRequest request) {
//        return authService.refresh(request);
//    }
//
//    @Operation(
//            summary = "Get current user",
//            description = "Returns the profile of the currently authenticated user."
//    )
//    @ApiResponses({
//            @ApiResponse(responseCode = "200", description = "Current user profile"),
//            @ApiResponse(responseCode = "401", description = "Unauthorized")
//    })
//    @GetMapping("/me")
//    public ResponseEntity<MeResponse> getMe() {
//        return authService.getMe();
//    }
//
//    @Operation(
//            summary = "Log out",
//            description = "Revokes the refresh token and ends the user session."
//    )
//    @ApiResponses({
//            @ApiResponse(responseCode = "204", description = "Logged out successfully"),
//            @ApiResponse(responseCode = "401", description = "Unauthorized")
//    })
//    @PostMapping("/logout")
//    public ResponseEntity<Void> logout() {
//        return authService.logout();
//    }
}
