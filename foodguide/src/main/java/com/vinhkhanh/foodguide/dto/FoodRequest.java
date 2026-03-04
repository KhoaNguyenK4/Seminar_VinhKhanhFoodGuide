package com.vinhkhanh.foodguide.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class FoodRequest {

    @NotBlank(message = "Name is required")
    private String name;

    @NotNull(message = "Price is required")
    private Double price;

    private String description;

    // 🔥 PHẢI CÓ DÒNG NÀY
    private String imageUrl;

    @NotNull(message = "Location ID is required")
    private Long locationId;
}