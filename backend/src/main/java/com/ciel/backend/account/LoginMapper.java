package com.ciel.backend.account;

import org.springframework.stereotype.Service;

@Service
public class LoginMapper {

    public Account toAccount(SignupDto dto) {
        if (dto == null) {
            throw new NullPointerException("The user dto should not be null");
        } else {
            Account account = new Account();
            account.setUsername(dto.username());
            account.setPassword(dto.password());
            return account;
        }
    }

    public LoginResponseDto toAccountResponseDto(Account account, String token) {
        return new LoginResponseDto(account.getUsername(), token);
    }
}
