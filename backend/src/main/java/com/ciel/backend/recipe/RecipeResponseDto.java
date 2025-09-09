package com.ciel.backend.recipe;

import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record RecipeResponseDto(
        Integer id,
        String title,
        List<String> ingredients,
        List<String> procedure
) {
}
