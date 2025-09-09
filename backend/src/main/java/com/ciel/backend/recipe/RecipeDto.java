package com.ciel.backend.recipe;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record RecipeDto(
        @NotBlank(message = "Recipe title must not be empty")
        String title,

        @NotEmpty(message = "Recipe ingredients must not be empty")
        List<@NotBlank(message = "Ingredient cannot be empty") String> ingredients,

        @NotEmpty(message = "Recipe procedure must not be empty")
        List<@NotBlank(message = "Procedure step cannot be empty") String> procedure
) {
}
