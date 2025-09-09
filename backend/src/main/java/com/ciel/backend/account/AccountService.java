package com.ciel.backend.account;

import com.ciel.backend.exception.InvalidCredentialsException;
import org.springframework.stereotype.Service;

@Service
public class AccountService {
    private final AccountRepository accountRepository;
    private final SignupMapper signupMapper;

    public AccountService(AccountRepository accountRepository, SignupMapper accountMapper) {
        this.accountRepository = accountRepository;
        this.signupMapper = accountMapper;
    }

    public SignupResponseDto createAccount(SignupDto dto) {
        Account account = signupMapper.toAccount(dto);
        Account createdAccount = accountRepository.save(account);
        return signupMapper.toAccountResponseDto(createdAccount);
    }

    public Account findAccountByUsername(String username) {
        return accountRepository.findByUsername(username)
                .orElseThrow(() -> new InvalidCredentialsException("Username not found: " + username));
    }
}
