package com.ciel.backend.account;

import com.ciel.backend.accountprofile.AccountProfile;
import com.ciel.backend.recipe.Recipe;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(
        name = "account"
)
public class Account {
    @Id
    @GeneratedValue
    private Integer id;
    @Column(
            length = 20,
            unique = true
    )
    private String username;
    private String password;
    @Column(
            unique = true
    )
    private String email;
    @OneToOne(
            mappedBy = "account",
            cascade = {CascadeType.ALL}
    )
    private AccountProfile accountProfile;

    @OneToMany(
            mappedBy = "account",
            cascade = {CascadeType.ALL}
    )
    private List<Recipe> recipes = new ArrayList<>();

    public Account() {
    }

    public List<Recipe> getRecipes() {
        return recipes;
    }

    public void setRecipes(List<Recipe> recipes) {
        this.recipes = recipes;
    }

    public Account(String username, String password, String email, String phone, String firstName, String lastName, AccountProfile accountProfile) {
        this.username = username;
        this.password = password;
        this.email = email;
        this.accountProfile = accountProfile;
    }

    public AccountProfile getAccountProfile() {
        return this.accountProfile;
    }

    public void setAccountProfile(AccountProfile accountProfile) {
        this.accountProfile = accountProfile;
    }

    public Integer getId() {
        return this.id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getUsername() {
        return this.username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return this.password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getEmail() {
        return this.email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}
