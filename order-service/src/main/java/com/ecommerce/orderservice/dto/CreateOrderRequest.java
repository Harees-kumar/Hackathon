package com.ecommerce.orderservice.dto;
import java.util.List;
import lombok.Data;
@Data
public class CreateOrderRequest {
    private String customerName;
    private String shippingAddress;
    private List<OrderItemDto> orderItems;
}
