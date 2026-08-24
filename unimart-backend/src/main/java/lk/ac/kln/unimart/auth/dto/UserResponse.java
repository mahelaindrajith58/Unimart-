package lk.ac.kln.unimart.auth.dto;

import lk.ac.kln.unimart.auth.entity.Role;

public record UserResponse(
    Long id,
    String universityEmail,
    String fullName,
    Role role
) {}
