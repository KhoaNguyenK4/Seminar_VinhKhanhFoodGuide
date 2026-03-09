package com.vinhkhanh.foodguide.controller;

import com.vinhkhanh.foodguide.dto.ContactRequest;
import com.vinhkhanh.foodguide.entity.Contact;
import com.vinhkhanh.foodguide.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

// @RestController = Controller trả về JSON
// @RequestMapping = URL prefix cho tất cả endpoints
// @CrossOrigin = Cho phép FE (localhost:5173) gọi API
@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*")
public class ContactController {

    @Autowired
    private ContactService contactService;

    // POST /api/contact
    // @Valid = Kiểm tra validation từ ContactRequest
    // @RequestBody = Nhận JSON từ FE
    @PostMapping
    public ResponseEntity<?> submitContact(@Valid @RequestBody ContactRequest request) {
        try {
            // Lưu vào DB
            Contact saved = contactService.saveContact(request);
            
            // Trả về thông báo thành công
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm.",
                "contactId", saved.getContactId()
            ));
        } catch (Exception e) {
            // In lỗi ra để debug
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of(
                "success", false,
                "message", "Có lỗi xảy ra: " + e.getMessage()
            ));
        }
    }

    // GET /api/contact - Lấy tất cả tin nhắn (dành cho Admin)
    @GetMapping
    public ResponseEntity<List<Contact>> getAllContacts() {
        return ResponseEntity.ok(contactService.getAllContacts());
    }
}
