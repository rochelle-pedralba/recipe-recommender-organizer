package com.ciel.backend.recipe;

import org.springframework.stereotype.Service;

@Service
public class RecipeMapper  {

    public Recipe toRecipe(RecipeDto dto) {
        if (dto == null) {
            throw new NullPointerException("The recipe dto should not be null");
        } else {
            Recipe recipe = new Recipe();
            recipe.setTitle(dto.title());
            recipe.setIngredients(dto.ingredients());
            recipe.setProcedure(dto.procedure());

            return recipe;
        }
    }

    public RecipeResponseDto toRecipeResponseDto(Recipe recipe) {
        return new RecipeResponseDto(
                recipe.getId(),
                recipe.getTitle(),
                recipe.getIngredients(),
                recipe.getProcedure()
        );
    }
}
