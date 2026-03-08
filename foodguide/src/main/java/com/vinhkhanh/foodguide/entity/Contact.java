package com.vinhkhanh.foodguide.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

// @Entity = Class này đại diện cho 1 bảng trong Database
@Entity
@Table(name = "contacts")
@Data           // Tự tạo getter, setter
@NoArgsConstructor  // Tự tạo constructor rỗng
@AllArgsConstructor // Tự tạo constructor đủ tham số
public class Contact {

    // Primary key - tự tăng
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "contact_id")
    private Long contactId;

    // Họ tên người gửi
    @Column(name = "full_name", nullable = false, length = 100)
    private String fullName;

    // Email người gửi
    @Column(name = "email", nullable = false, length = 100)
    private String email;

    // Chủ đề tin nhắn
    @Column(name = "subject", length = 200)
    private String subject;

    // Nội dung tin nhắn
    @Column(name = "message", nullable = false, columnDefinition = "TEXT")
    private String message;

    // Thời gian gửi - tự động set khi tạo
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    // Tự động set thời gian trước khi lưu vào DB
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
