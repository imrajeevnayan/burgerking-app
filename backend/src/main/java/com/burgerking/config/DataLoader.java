package com.burgerking.config;

import com.burgerking.entity.Category;
import com.burgerking.entity.Product;
import com.burgerking.repository.CategoryRepository;
import com.burgerking.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataLoader implements CommandLineRunner {
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Override
    public void run(String... args) throws Exception {
        loadCategories();
        loadProducts();
    }
    
    private void loadCategories() {
        if (categoryRepository.count() == 0) {
            Category premiumBurgers = new Category("Premium Burgers", "Delicious premium burgers with high-quality ingredients");
            premiumBurgers.setImageUrl("/images/categories/premium-burgers.jpg");
            
            Category bkCafe = new Category("BK Cafe", "Fresh coffee and beverages from BK Cafe");
            bkCafe.setImageUrl("/images/categories/bk-cafe.jpg");
            
            Category chickenWings = new Category("Chicken Wings & Nuggets", "Crispy chicken wings and nuggets");
            chickenWings.setImageUrl("/images/categories/chicken-wings.jpg");
            
            Category desserts = new Category("Desserts", "Sweet treats and desserts");
            desserts.setImageUrl("/images/categories/desserts.jpg");
            
            Category sides = new Category("Sides & Beverages", "Delicious sides and refreshing beverages");
            sides.setImageUrl("/images/categories/sides-beverages.jpg");
            
            categoryRepository.save(premiumBurgers);
            categoryRepository.save(bkCafe);
            categoryRepository.save(chickenWings);
            categoryRepository.save(desserts);
            categoryRepository.save(sides);
            
            System.out.println("Categories loaded successfully!");
        }
    }
    
    private void loadProducts() {
        if (productRepository.count() == 0) {
            Category premiumBurgers = categoryRepository.findByName("Premium Burgers").orElse(null);
            Category bkCafe = categoryRepository.findByName("BK Cafe").orElse(null);
            Category chickenWings = categoryRepository.findByName("Chicken Wings & Nuggets").orElse(null);
            Category desserts = categoryRepository.findByName("Desserts").orElse(null);
            Category sides = categoryRepository.findByName("Sides & Beverages").orElse(null);
            
            if (premiumBurgers != null) {
                Product whopper = new Product("Whopper", "The iconic Burger King burger with flame-grilled beef patty", 
                    new BigDecimal("299.00"), premiumBurgers);
                whopper.setIsFeatured(true);
                whopper.setImageUrl("/images/products/whopper.jpg");
                whopper.setIngredients("Sesame bun, flame-grilled beef patty, lettuce, tomato, pickles, onions, ketchup, mayonnaise");
                
                Product chickenWhopper = new Product("Chicken Whopper", "Flame-grilled chicken patty with fresh vegetables", 
                    new BigDecimal("279.00"), premiumBurgers);
                chickenWhopper.setImageUrl("/images/products/chicken-whopper.jpg");
                chickenWhopper.setIngredients("Sesame bun, flame-grilled chicken patty, lettuce, tomato, pickles, onions, ketchup, mayonnaise");
                
                Product paneerKingMelt = new Product("Paneer King Melt", "Crispy paneer patty with melted cheese", 
                    new BigDecimal("189.00"), premiumBurgers);
                paneerKingMelt.setImageUrl("/images/products/paneer-king-melt.jpg");
                
                productRepository.save(whopper);
                productRepository.save(chickenWhopper);
                productRepository.save(paneerKingMelt);
            }
            
            if (bkCafe != null) {
                Product coffee = new Product("Americano Coffee", "Rich and bold Americano coffee", 
                    new BigDecimal("120.00"), bkCafe);
                coffee.setImageUrl("/images/products/americano.jpg");
                
                Product coldCoffee = new Product("Cold Coffee", "Refreshing cold coffee with ice", 
                    new BigDecimal("150.00"), bkCafe);
                coldCoffee.setImageUrl("/images/products/cold-coffee.jpg");
                
                productRepository.save(coffee);
                productRepository.save(coldCoffee);
            }
            
            if (chickenWings != null) {
                Product chickenWings8 = new Product("Chicken Wings (8 pieces)", "8 pieces of crispy chicken wings", 
                    new BigDecimal("199.00"), chickenWings);
                chickenWings8.setImageUrl("/images/products/chicken-wings-8.jpg");
                
                Product chickenNuggets = new Product("Chicken Nuggets (6 pieces)", "6 pieces of golden chicken nuggets", 
                    new BigDecimal("149.00"), chickenWings);
                chickenNuggets.setImageUrl("/images/products/chicken-nuggets.jpg");
                
                productRepository.save(chickenWings8);
                productRepository.save(chickenNuggets);
            }
            
            if (desserts != null) {
                Product applePie = new Product("Apple Pie", "Warm apple pie with cinnamon", 
                    new BigDecimal("89.00"), desserts);
                applePie.setImageUrl("/images/products/apple-pie.jpg");
                
                Product softServe = new Product("Soft Serve Ice Cream", "Creamy vanilla soft serve ice cream", 
                    new BigDecimal("79.00"), desserts);
                softServe.setImageUrl("/images/products/soft-serve.jpg");
                
                productRepository.save(applePie);
                productRepository.save(softServe);
            }
            
            if (sides != null) {
                Product frenchFries = new Product("French Fries", "Crispy golden french fries", 
                    new BigDecimal("99.00"), sides);
                frenchFries.setImageUrl("/images/products/french-fries.jpg");
                
                Product onionRings = new Product("Onion Rings", "Crispy battered onion rings", 
                    new BigDecimal("129.00"), sides);
                onionRings.setImageUrl("/images/products/onion-rings.jpg");
                
                Product cola = new Product("Coca Cola", "Refreshing Coca Cola beverage", 
                    new BigDecimal("60.00"), sides);
                cola.setImageUrl("/images/products/coca-cola.jpg");
                
                productRepository.save(frenchFries);
                productRepository.save(onionRings);
                productRepository.save(cola);
            }
            
            System.out.println("Products loaded successfully!");
        }
    }
}