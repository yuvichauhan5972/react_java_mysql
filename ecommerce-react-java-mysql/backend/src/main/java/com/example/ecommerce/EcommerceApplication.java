package com.example.ecommerce;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class EcommerceApplication {
    public static void main(String[] args) {
        SpringApplication.run(EcommerceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedProducts(ProductRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Product("Wireless Headphones", "Comfortable Bluetooth headphones with clear sound.", 2499.00, "Electronics", "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"));
                repository.save(new Product("Smart Watch", "Everyday smart watch with activity tracking.", 3999.00, "Electronics", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"));
                repository.save(new Product("Classic Backpack", "Durable backpack for work, college and travel.", 1799.00, "Accessories", "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"));
                repository.save(new Product("Running Shoes", "Lightweight shoes for daily walks and running.", 2999.00, "Fashion", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"));
                repository.save(new Product("Desk Lamp", "Minimal LED desk lamp for your workspace.", 1299.00, "Home", "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800"));
                repository.save(new Product("Travel Bottle", "Reusable insulated bottle for everyday use.", 699.00, "Home", "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800"));
            }
        };
    }
}
