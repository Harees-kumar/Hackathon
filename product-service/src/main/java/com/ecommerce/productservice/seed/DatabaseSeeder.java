package com.ecommerce.productservice.seed;

import com.ecommerce.productservice.entity.Product;
import com.ecommerce.productservice.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DatabaseSeeder {

    @Bean
    CommandLineRunner initDatabase(ProductRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.saveAll(List.of(
                    new Product(null, "Margherita Pizza", "Pizza", "Box", 12.99, "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80", 100),
                    new Product(null, "Pepperoni Pizza", "Pizza", "Box", 14.99, "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80", 100),
                    new Product(null, "Coca Cola", "Drink", "Bottle", 2.99, "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80", 200),
                    new Product(null, "Garlic Bread", "Bread", "Paper", 4.99, "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&q=80", 50)
                ));
            }
        };
    }
}
