package com.example.ecommerce;

import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) private String name;
    @Column(length = 1000) private String description;
    @Column(nullable = false) private double price;
    @Column(nullable = false) private String category;
    @Column(length = 1000) private String imageUrl;

    public Product() {}
    public Product(String name, String description, double price, String category, String imageUrl) {
        this.name = name; this.description = description; this.price = price;
        this.category = category; this.imageUrl = imageUrl;
    }
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public double getPrice() { return price; }
    public String getCategory() { return category; }
    public String getImageUrl() { return imageUrl; }
}
