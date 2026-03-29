package com.ecommerce.orderservice.client;

import com.ecommerce.orderservice.dto.ProductDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "PRODUCT-SERVICE", path = "/api/products")
public interface ProductClient {
    @GetMapping("/{id}")
    ProductDto getProductById(@PathVariable("id") Long id);

    @org.springframework.web.bind.annotation.PutMapping("/inventory")
    void updateInventory(@org.springframework.web.bind.annotation.RequestBody java.util.List<java.util.Map<String, Object>> items);
}
