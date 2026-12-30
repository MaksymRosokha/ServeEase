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
@Data
@Builder
public class RegisterCustomerRequest {

    @NotBlank(message = "The full name is mandatory")
    @Size(min = 3, max = 160, message = "The full name must be between 3 and 160 characters long")
    private String fullName;

    @NotBlank(message = "The email is mandatory")
    @Email(message = "Invalid email format")
    @Size(max = 255, message = "The email must be at most 255 characters long")
    private String email;

    @Size(max = 40, message = "The phone number must be at most 40 characters long")
    private String phone;

    @NotBlank(message = "The password is mandatory")
    @Size(min = 8, max = 72, message = "The password must be between 8 and 72 characters long")
    private String password;
}
