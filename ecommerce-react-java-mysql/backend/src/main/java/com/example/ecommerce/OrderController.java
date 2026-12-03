package com.example.ecommerce;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api")
public class OrderController {
    private final ProductRepository products;
    private final OrderRepository orders;

    public OrderController(ProductRepository products, OrderRepository orders) {
        this.products = products; this.orders = orders;
    }

    @GetMapping("/products")
    public List<Product> products() { return products.findAll(); }

    @GetMapping("/products/{id}")
    public Product product(@PathVariable Long id) {
        return products.findById(id).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));
    }

    @GetMapping("/orders")
    public List<OrderEntity> orders() { return orders.findAll(); }

    @PostMapping("/orders")
    @ResponseStatus(HttpStatus.CREATED)
    public OrderEntity createOrder(@Valid @RequestBody CreateOrderRequest request) {
        double total = 0;
        OrderEntity order = new OrderEntity(request.customerName(), request.email(), 0);
        for (OrderLine line : request.items()) {
            Product product = products.findById(line.productId()).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown product: " + line.productId()));
            total += product.getPrice() * line.quantity();
            order.addItem(new OrderItem(product.getId(), product.getName(), line.quantity(), product.getPrice()));
        }
        // Recreate with the calculated total while retaining item data.
        OrderEntity savedOrder = new OrderEntity(request.customerName(), request.email(), total);
        for (OrderLine line : request.items()) {
            Product product = products.findById(line.productId()).orElseThrow();
            savedOrder.addItem(new OrderItem(product.getId(), product.getName(), line.quantity(), product.getPrice()));
        }
        return orders.save(savedOrder);
    }

    public record OrderLine(@Min(1) Long productId, @Min(1) int quantity) {}
    public record CreateOrderRequest(
        @NotBlank String customerName,
        @NotBlank @Email String email,
        @NotEmpty List<@Valid OrderLine> items
    ) {}
}
