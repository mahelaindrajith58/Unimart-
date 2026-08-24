package lk.ac.kln.unimart.auth.dto;

public record AuthResponse(
    String accessToken,
    String refreshToken,
    String tokenType,
    long expiresInMinutes,
    UserResponse user
) {}
