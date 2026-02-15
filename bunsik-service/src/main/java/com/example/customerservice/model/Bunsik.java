package com.example.customerservice.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "orderbunsik")
public class Bunsik {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; // 아이디

    private String name; // 이름

    private int stock; // 재고

    private String description; // 설명

    private double price; // 가격


}
