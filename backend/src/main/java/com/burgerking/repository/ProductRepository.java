package com.burgerking.repository;

import com.burgerking.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    List<Product> findByCategoryIdAndIsAvailableTrue(Long categoryId);
    
    List<Product> findByIsAvailableTrueAndIsFeaturedTrue();
    
    @Query("SELECT p FROM Product p WHERE p.isAvailable = true AND (LOWER(p.name) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<Product> searchProducts(@Param("query") String query);
    
    @Query("SELECT p FROM Product p WHERE p.isAvailable = true ORDER BY p.isFeatured DESC, p.name")
    List<Product> findAvailableProductsOrderByFeatured();
    
    @Query("SELECT p FROM Product p WHERE p.category.id = :categoryId AND p.isAvailable = true ORDER BY p.isFeatured DESC, p.name")
    List<Product> findAvailableProductsByCategory(@Param("categoryId") Long categoryId);
    
    Boolean existsByName(String name);
}