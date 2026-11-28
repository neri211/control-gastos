package com.controlgastos.dto;
import jakarta.validation.constraints.*;
public class AuthDtos {
    public record RegisterRequest(@NotBlank String nombre, @Email @NotBlank String email, @Size(min=6) String password) {}
    public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}
    public record AuthResponse(String token, String nombre, String email) {}
}
