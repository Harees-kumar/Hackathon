package com.ecommerce.orderservice.dto;
import java.util.List;
import lombok.Data;
@Data
public class CreateOrderRequest {
    private List<OrderItemDto> orderItem;
}
