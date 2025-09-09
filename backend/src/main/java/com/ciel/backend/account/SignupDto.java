package com.ciel.backend.account;

import jakarta.validation.constraints.NotEmpty;

public record SignupDto(@NotEmpty(
        message = "username must not be empty"
) String username, @NotEmpty(
        message = "password must not be empty"
) String password, @NotEmpty(
        message = "email must not be empty"
) String email) {
}
