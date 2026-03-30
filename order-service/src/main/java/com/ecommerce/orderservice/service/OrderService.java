package com.ecommerce.orderservice.service;

import com.ecommerce.orderservice.client.ProductClient;
import com.ecommerce.orderservice.dto.CreateOrderRequest;
import com.ecommerce.orderservice.dto.OrderCreated;
import com.ecommerce.orderservice.dto.OrderItemDto;
import com.ecommerce.orderservice.dto.ProductDto;
import com.ecommerce.orderservice.entity.Order;
import com.ecommerce.orderservice.entity.OrderItem;
import com.ecommerce.orderservice.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class OrderService {
    @Autowired
    private ProductClient productClient;

    @Autowired
    private OrderRepository orderRepo;

    public OrderCreated createOrder(CreateOrderRequest orderRequest) {
        Order order = new Order();
        order.setStatus("Pending");
        order.setCustomerName(orderRequest.getCustomerName());
        order.setShippingAddress(orderRequest.getShippingAddress());
        double totalItemsAmount = 0;

        java.util.List<java.util.Map<String, Object>> inventoryUpdates = new java.util.ArrayList<>();

        for(OrderItemDto item : orderRequest.getOrderItems()){
            OrderItem orderItem = new OrderItem();
            orderItem.setName(item.getName());
            orderItem.setPrice(item.getPrice());
            orderItem.setImage(item.getImage());
            orderItem.setQuantity(item.getQuantity());
            ProductDto product = productClient.getProductById(item.getProductId());
            if(product == null) {
                throw new RuntimeException("product not found");
            }
            orderItem.setProductId(product.getId());
            totalItemsAmount += item.getPrice() * item.getQuantity();
            order.getOrderItems().add(orderItem);

            java.util.Map<String, Object> update = new java.util.HashMap<>();
            update.put("productId", product.getId());
            update.put("quantity", item.getQuantity());
            inventoryUpdates.add(update);
        }
        
        // Decrement actual inventory via product microservice
        productClient.updateInventory(inventoryUpdates);

        order.setTotalItemsAmount(totalItemsAmount);
        double taxAmount = 0;
        double totalAmount = totalItemsAmount + taxAmount;
        
        order.setTotalAmount(totalAmount);
        order.setTaxAmount(taxAmount);
        String refId = UUID.randomUUID().toString();
        order.setReferenceId(refId);
        
        orderRepo.save(order);
        return new OrderCreated(refId);
    }

    public Order getOrder(String referenceId) {
        return orderRepo.findByReferenceId(referenceId)
             .orElseThrow(() -> new RuntimeException("order not found with reference id " + referenceId));
    }
}
