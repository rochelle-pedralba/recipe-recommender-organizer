package com.ciel.backend.recipe;

import com.ciel.backend.account.*;
import com.ciel.backend.exception.InvalidCredentialsException;
import com.ciel.backend.exception.RecipeNotFoundException;
import com.ciel.backend.exception.UnauthorizedAccessException;
import org.springframework.stereotype.Service;

import javax.security.auth.login.AccountNotFoundException;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RecipeService {

    private final RecipeRepository recipeRepository;
    private final AccountRepository accountRepository;
    private final RecipeMapper recipeMapper;
    private final JwtService jwtService;

    public RecipeService(
            RecipeRepository recipeRepository,
            AccountRepository accountRepository,
            RecipeMapper recipeMapper,
            JwtService jwtService
    ) {
        this.recipeRepository = recipeRepository;
        this.accountRepository = accountRepository;
        this.recipeMapper = recipeMapper;
        this.jwtService = jwtService;
    }

    public Account returnAccount(String token) {

        try {
            String username = jwtService.extractUsername(token);
            return accountRepository.findByUsername(username).orElseThrow(() -> new AccountNotFoundException(username));
        } catch (Exception e) {
            throw new InvalidCredentialsException(e.getMessage());
        }

    }

    public Recipe validateOwner(Integer id, String token) {

        var account = this.returnAccount(token);

        Recipe recipe = recipeRepository.findRecipeById(id)
                .orElseThrow(() -> new RecipeNotFoundException(Integer.toString(id)));

        if (!recipe.getAccount().getId().equals(account.getId())) {
            throw new UnauthorizedAccessException("The recipe id does not exist in this account");
        }

        return recipe;
    }

    public RecipeResponseDto saveRecipe(RecipeDto dto, String token) {

        Account account = this.returnAccount(token);
        var recipe = recipeMapper.toRecipe(dto);

        recipe.setAccount(account);
        var savedRecipe = recipeRepository.save(recipe);

        return recipeMapper.toRecipeResponseDto(savedRecipe);
    }

    public List<RecipeResponseDto> getAllRecipe(String token) {

        Account account = this.returnAccount(token);

        return recipeRepository.findAllByAccountIdOrderByUpdatedAtDesc(account.getId())
                .stream()
                .map(recipeMapper::toRecipeResponseDto)
                .collect(Collectors.toList());
    }

    public String deleteRecipeById(Integer id, String token) {
        Recipe recipe = this.validateOwner(id, token);
        recipeRepository.delete(recipe);
        return "Recipe with name " + recipe.getTitle() + " has been deleted";
    }

    public RecipeResponseDto editRecipeById(Integer id, RecipeDto dto, String token) {

        Recipe recipe = this.validateOwner(id, token);

        recipe.setTitle(dto.title());
        recipe.setIngredients(dto.ingredients());
        recipe.setProcedure(dto.procedure());
        Recipe updatedRecipe = recipeRepository.save(recipe);

        return recipeMapper.toRecipeResponseDto(updatedRecipe);
    }
}
