package com.ciel.backend.account;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping({"/account"})
public class AccountPageController {
    private final AccountService accountService;

    public AccountPageController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping({"/login"})
    public String showLoginPage() {
        return "account/login";
    }

    @GetMapping({"/signup"})
    public String showSignupPage(Model model) {
        model.addAttribute("account", new Account());
        return "account/signup";
    }
}
