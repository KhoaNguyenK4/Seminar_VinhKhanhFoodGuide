package com.vinhkhanh.foodguide.repository;

import com.vinhkhanh.foodguide.entity.Contact;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// JpaRepository<Contact, Long>:
// - Contact = Entity class
// - Long = kiểu dữ liệu của Primary Key
// JpaRepository tự động cung cấp các method:
// save(), findById(), findAll(), deleteById(),...
@Repository
public interface ContactRepository extends JpaRepository<Contact, Long> {
    // Không cần viết thêm gì, JpaRepository đã có đủ!
}
