package com.burgerking.service;

import com.burgerking.dto.product.ProductResponse;
import com.burgerking.entity.Category;
import com.burgerking.entity.Product;
import com.burgerking.repository.CategoryRepository;
import com.burgerking.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public List<ProductResponse> getAvailableProducts() {
        return productRepository.findAvailableProductsOrderByFeatured().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public List<ProductResponse> getFeaturedProducts() {
        return productRepository.findByIsAvailableTrueAndIsFeaturedTrue().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public List<ProductResponse> getProductsByCategory(Long categoryId) {
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + categoryId));
        
        return productRepository.findAvailableProductsByCategory(categoryId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public List<ProductResponse> searchProducts(String query) {
        return productRepository.searchProducts(query).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        return convertToResponse(product);
    }
    
    public ProductResponse createProduct(Product product) {
        if (productRepository.existsByName(product.getName())) {
            throw new RuntimeException("Product already exists with name: " + product.getName());
        }
        
        Category category = categoryRepository.findById(product.getCategory().getId())
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + product.getCategory().getId()));
        product.setCategory(category);
        
        Product savedProduct = productRepository.save(product);
        return convertToResponse(savedProduct);
    }
    
    public ProductResponse updateProduct(Long id, Product productDetails) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        
        if (!product.getName().equals(productDetails.getName()) && 
            productRepository.existsByName(productDetails.getName())) {
            throw new RuntimeException("Product already exists with name: " + productDetails.getName());
        }
        
        if (!product.getCategory().getId().equals(productDetails.getCategory().getId())) {
            Category category = categoryRepository.findById(productDetails.getCategory().getId())
                    .orElseThrow(() -> new RuntimeException("Category not found with id: " + productDetails.getCategory().getId()));
            product.setCategory(category);
        }
        
        product.setName(productDetails.getName());
        product.setDescription(productDetails.getDescription());
        product.setPrice(productDetails.getPrice());
        product.setDiscountedPrice(productDetails.getDiscountedPrice());
        product.setImageUrl(productDetails.getImageUrl());
        product.setIngredients(productDetails.getIngredients());
        product.setAllergens(productDetails.getAllergens());
        product.setIsAvailable(productDetails.getIsAvailable());
        product.setIsFeatured(productDetails.getIsFeatured());
        product.setStockQuantity(productDetails.getStockQuantity());
        
        Product updatedProduct = productRepository.save(product);
        return convertToResponse(updatedProduct);
    }
    
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        productRepository.delete(product);
    }
    
    private ProductResponse convertToResponse(Product product) {
        ProductResponse response = new ProductResponse();
        response.setId(product.getId());
        response.setName(product.getName());
        response.setDescription(product.getDescription());
        response.setPrice(product.getPrice());
        response.setDiscountedPrice(product.getDiscountedPrice());
        response.setImageUrl(product.getImageUrl());
        response.setIngredients(product.getIngredients());
        response.setAllergens(product.getAllergens());
        response.setIsAvailable(product.getIsAvailable());
        response.setIsFeatured(product.getIsFeatured());
        response.setStockQuantity(product.getStockQuantity());
        response.setFinalPrice(product.getFinalPrice());
        
        if (product.getCategory() != null) {
            response.setCategory(new ProductResponse.CategoryResponse(product.getCategory()));
        }
        
        return response;
    }
}