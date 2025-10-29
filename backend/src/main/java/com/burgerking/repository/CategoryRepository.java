package com.burgerking.repository;

import com.burgerking.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    
    Optional<Category> findByName(String name);
    
    Boolean existsByName(String name);
    
    @Query("SELECT c FROM Category c WHERE c.isActive = true ORDER BY c.name")
    List<Category> findActiveCategories();
    
    @Query("SELECT c FROM Category c JOIN c.products p WHERE c.isActive = true AND p.isAvailable = true GROUP BY c ORDER BY c.name")
    List<Category> findCategoriesWithAvailableProducts();
}