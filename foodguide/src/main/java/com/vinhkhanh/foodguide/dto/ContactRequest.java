package com.vinhkhanh.foodguide.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

// DTO = Data Transfer Object
// Đây là class chứa data FE gửi lên BE
// Khác với Entity: DTO không có @Entity, không map với DB
@Data
public class ContactRequest {

    // @NotBlank = không được để trống
    @NotBlank(message = "Họ tên không được để trống")
    @Size(max = 100, message = "Họ tên không quá 100 ký tự")
    private String fullName;

    // @Email = phải đúng định dạng email
    @NotBlank(message = "Email không được để trống")
    @Email(message = "Email không hợp lệ")
    private String email;

    @Size(max = 200, message = "Chủ đề không quá 200 ký tự")
    private String subject;

    @NotBlank(message = "Nội dung không được để trống")
    private String message;
}
