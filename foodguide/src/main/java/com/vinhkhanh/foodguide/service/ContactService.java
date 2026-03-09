package com.vinhkhanh.foodguide.service;

import com.vinhkhanh.foodguide.dto.ContactRequest;
import com.vinhkhanh.foodguide.entity.Contact;
import com.vinhkhanh.foodguide.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContactService {

    @Autowired
    private ContactRepository contactRepository;

    // Xử lý lưu contact message vào DB
    public Contact saveContact(ContactRequest request) {
        // Tạo entity mới từ request
        Contact contact = new Contact();
        contact.setFullName(request.getFullName());
        contact.setEmail(request.getEmail());
        contact.setSubject(request.getSubject());
        contact.setMessage(request.getMessage());
        // createdAt tự động set nhờ @PrePersist

        // Lưu vào DB và trả về object đã lưu
        return contactRepository.save(contact);
    }

    // Lấy tất cả tin nhắn - dành cho Admin
    public List<Contact> getAllContacts() {
        return contactRepository.findAll();
    }
}
