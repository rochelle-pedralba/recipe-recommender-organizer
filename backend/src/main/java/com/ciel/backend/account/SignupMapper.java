package com.ciel.backend.account;

import com.ciel.backend.accountprofile.AccountProfile;
import org.springframework.stereotype.Service;

@Service
public class SignupMapper {
    public Account toAccount(SignupDto dto) {
        if (dto == null) {
            throw new NullPointerException("The account dto should not be null");
        } else {
            Account account = new Account();
            account.setUsername(dto.username());
            account.setEmail(dto.email());
            account.setPassword(dto.password());
            return account;
        }
    }

    public SignupResponseDto toAccountResponseDto(Account account) {
        return new SignupResponseDto(account.getUsername(), account.getEmail());
    }
}

