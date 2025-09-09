package com.ciel.backend.recipe;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RecipeRepository extends JpaRepository<Recipe, Integer> {
    List<Recipe> findAllByAccountIdOrderByUpdatedAtDesc(Integer accountId);
    Optional<Recipe> findRecipeById(Integer id);
}
