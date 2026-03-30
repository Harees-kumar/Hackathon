package com.ecommerce.orderservice.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="orders")
@Data
@NoArgsConstructor
public class Order {
   @Id
   @GeneratedValue(strategy = GenerationType.IDENTITY)
   private Long id;

   @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
   @JoinColumn(name="order_id")
   private List<OrderItem> orderItems = new ArrayList<>();

   private Double totalItemsAmount;
   private Double taxAmount;
   private Double totalAmount;
   private String status;
   private String referenceId;
   private String customerName;
   private String shippingAddress;

   public Order(List<OrderItem> orderItems, Double totalItemsAmount, Double totalAmount, Double taxAmount, String status, String referenceId, String customerName, String shippingAddress) {
       this.orderItems = orderItems;
       this.totalItemsAmount = totalItemsAmount;
       this.totalAmount = totalAmount;
       this.taxAmount = taxAmount;
       this.status = status;
       this.referenceId = referenceId;
       this.customerName = customerName;
       this.shippingAddress = shippingAddress;
   }
}
