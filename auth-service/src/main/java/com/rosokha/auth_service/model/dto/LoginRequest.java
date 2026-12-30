package com.rosokha.auth_service.model.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class LoginRequest {

    @NotBlank(message = "The email is mandatory")
    @Email(message = "Invalid email format")
    @Size(max = 255, message = "The email must be at most 255 characters long")
    private String email;

    @NotBlank(message = "The password is mandatory")
    private String password;
}
