package com.ciel.backend.account;

import com.ciel.backend.exception.InvalidCredentialsException;
import jakarta.servlet.http.Cookie;
import jakarta.validation.Valid;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(
        origins = "http://localhost:5173",
        allowCredentials = "true"
)
public class AccountApiController {
    private final AccountService accountService;
    private final JwtService jwtService;

    public AccountApiController(AccountService accountService, JwtService jwtService) {
        this.accountService = accountService;
        this.jwtService = jwtService;
    }

    @PostMapping({"/create-account"})
    public SignupResponseDto createAccount(@RequestBody @Valid SignupDto dto) {
        return this.accountService.createAccount(dto);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(@RequestBody LoginDto dto, HttpServletResponse response) {
        Account account = this.accountService.findAccountByUsername(dto.username());
        if (!account.getPassword().equals(dto.password())) {
            throw new InvalidCredentialsException("Incorrect password");
        }

        String token = jwtService.generateToken(account.getUsername());

        Cookie cookie = new Cookie("token", token);
        cookie.setHttpOnly(true);
        cookie.setSecure(false); // Change later to true
        cookie.setPath("/");
        response.addCookie(cookie);

        return ResponseEntity.ok(new LoginResponseDto(account.getUsername(), "Login Successful"));
    }

    @GetMapping("/auth/check")
    public ResponseEntity<Map<String, Boolean>> checkAuth(@CookieValue(name = "token", required = false) String token) {
        boolean authenticated = false;

        if (token != null) {
            try {
                String username = jwtService.extractUsername(token); // <-- get username
                Account account = accountService.findAccountByUsername(username);
                if (account != null && jwtService.validateToken(token, username)) { // validate token
                    authenticated = true;
                }
            } catch (Exception e) {
                authenticated = false;
            }
        }

        Map<String, Boolean> response = new HashMap<>();
        response.put("authenticated", authenticated);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/auth/me")
    public ResponseEntity<?> getCurrentUser(@CookieValue(name = "token", required = false) String token) {
        if (token == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("authenticated", false, "message", "No token provided"));
        }

        try {
            // Extract username from JWT
            String username = jwtService.extractUsername(token);

            // Validate token
            if (!jwtService.validateToken(token, username)) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("authenticated", false, "message", "Invalid or expired token"));
            }

            // Fetch account data from DB
            Account account = accountService.findAccountByUsername(username);

            if (account == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("authenticated", false, "message", "User not found"));
            }

            // Return full account data
            return ResponseEntity.ok(
                    Map.of(
                            "authenticated", true,
                            "user", Map.of(
                                    "id", account.getId(),
                                    "username", account.getUsername(),
                                    "email", account.getEmail()
                            )
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("authenticated", false, "message", "Token processing error"));
        }
    }

    @PostMapping({"/logout"})
    public ResponseEntity<?> logout(HttpServletResponse response) {
        Cookie cookie = new Cookie("token", null);
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setPath("/");
        cookie.setMaxAge(0);
        response.addCookie(cookie);
        return ResponseEntity.ok("Logged out successfully");
    }
}
