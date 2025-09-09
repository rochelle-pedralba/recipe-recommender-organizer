package com.ciel.backend.recipe;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(
        origins = "http://localhost:5173",
        allowCredentials = "true"
)
public class RecipeApiController {

    private final RecipeService recipeService;

    public RecipeApiController(RecipeService recipeService) {
        this.recipeService = recipeService;
    }

    @PostMapping({"/create-recipe"})
    public ResponseEntity<RecipeResponseDto> createRecipe(
            @RequestBody @Valid RecipeDto dto,
            @CookieValue(name = "token", required = false) String token // ✅ extract token from cookies
    ) {
        var recipe =  recipeService.saveRecipe(dto, token);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(recipe);
    }

    @GetMapping({"/view-recipe"})
    public ResponseEntity<List<RecipeResponseDto>> getUserRecipes(@CookieValue(name = "token", required = false) String token) {
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(recipeService.getAllRecipe(token));
    }

    @DeleteMapping({"/delete-recipe/{id}"})
    public ResponseEntity<String> deleteRecipe(
            @PathVariable Integer id,
            @CookieValue(name="token",  required = false) String token
    ) {
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(recipeService.deleteRecipeById(id, token));
    }

    @PutMapping({"/edit-recipe/{id}"})
    public ResponseEntity<RecipeResponseDto> editRecipe(
            @PathVariable Integer id,
            @RequestBody @Valid RecipeDto dto,
            @CookieValue(name = "token", required = false) String token
    ) {
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(recipeService.editRecipeById(id, dto, token));
    }

}
