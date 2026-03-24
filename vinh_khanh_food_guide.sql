-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 14, 2026 at 08:05 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `vinh_khanh_food_guide`
--

-- --------------------------------------------------------

--
-- Table structure for table `audio_guide`
--

CREATE TABLE `audio_guide` (
  `audio_id` bigint(20) NOT NULL,
  `audio_url` varchar(255) NOT NULL,
  `language` varchar(50) NOT NULL,
  `location_id` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `audio_guide`
--

INSERT INTO `audio_guide` (`audio_id`, `audio_url`, `language`, `location_id`) VALUES
(1, '/uploads/audio/OcOanhVie.mp3', 'vi', 1),
(2, '/uploads/audio/SauNoVie.mp3', 'vi', 2),
(3, '/uploads/audio/OcThaoVie.mp3', 'vi', 3),
(4, '/uploads/audio/OcDaoVie.mp3', 'vi', 4),
(5, '/uploads/audio/VuOcVie.mp3', 'vi', 5),
(6, '/uploads/audio/LangQuanVie.mp3', 'vi', 6),
(7, '/uploads/audio/LangQuanVie.mp3', 'vi', 7),
(8, '/uploads/audio/OtXiemQuanVie.mp3', 'vi', 8),
(9, '/uploads/audio/BunCaChauDocVie.mp3', 'vi', 9),
(10, '/uploads/audio/ChiliVie.mp3', 'vi', 10),
(11, '/uploads/audio/QuanHoaVie.mp3', 'vi', 11),
(12, '/uploads/audio/OcOanhEng.mp3', 'en', 1),
(13, '/uploads/audio/SauNoEng.mp3', 'en', 2),
(14, '/uploads/audio/OcThaoEng.mp3', 'en', 3),
(15, '/uploads/audio/OcDaoEng.mp3', 'en', 4),
(16, '/uploads/audio/VuOcEng.m3p', 'en', 5),
(17, '/uploads/audio/LangQuanEng.mp3', 'en', 6),
(18, '/uploads/audio/LangQuanEng.mp3', 'en', 7),
(19, '/uploads/audio/OtXiemQuanEng.mp3', 'en', 8),
(20, '/uploads/audio/BunCaChauDocEng.mp3', 'en', 9),
(21, '/uploads/audio/ChiliEng.mp3', 'en', 10),
(22, '/uploads/audio/QuanHoaEng.mp3', 'en', 11);

-- --------------------------------------------------------

--
-- Table structure for table `food`
--

CREATE TABLE `food` (
  `food_id` bigint(20) NOT NULL,
  `price` double NOT NULL,
  `location_id` bigint(20) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `name_vi` varchar(255) DEFAULT NULL,
  `name_en` varchar(255) DEFAULT NULL,
  `description_vi` text DEFAULT NULL,
  `description_en` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `food`
--

INSERT INTO `food` (`food_id`, `price`, `location_id`, `image_url`, `name_vi`, `name_en`, `description_vi`, `description_en`) VALUES
(24, 65000, 1, '/uploads/images/ocoanh.png', 'Ốc Oanh Vĩnh Khánh', 'Oanh Vinh Khanh Snail', 'Ốc Oanh nằm ở số 534 đường Vĩnh Khánh. Đây là quán ốc được đánh giá ngon nhất nhì Sài Gòn. Ngoài ốc, ở đây còn có các món ăn cực ngon như bạch tuộc nướng, càng ghẹ rang muối ớt, chân gà nướng. Đến với Ốc Oanh, bạn sẽ được thưởng thức món ốc tươi ngon trong không gian thoải mái, rộng rãi.', 'Oc Oanh is located at 534 Vinh Khanh Street. This is one of the most highly rated snail restaurants in Saigon. Besides snails, they also have extremely delicious dishes such as grilled octopus, salt and chili fried crab claws, and grilled chicken feet. When you come to Oc Oanh, you will enjoy fresh and tasty snails in a comfortable and spacious space.'),
(25, 75000, 2, '/uploads/images/ocsauno.png', 'Quán ốc Sáu Nở', 'Sau No Restaurant', 'Quán ốc Sáu Nở có địa chỉ ở số 121 Vĩnh Khánh. Quán ốc Sáu Nở có không gian thoáng mát, sạch sẽ. Quán nổi tiếng với các loại nước chấm cực kỳ ngon, tạo nên hương vị đặc biệt cho từng món ăn. Ốc ở đây có kích thước rất to. Món ăn không thể bỏ lỡ khi tới quán: ốc hương xào bơ, sò điệp nướng phô mai, gân cá ngừ nướng muối.', 'Sáu Nở Snail Restaurant is located at 121 Vĩnh Khánh. The restaurant has a spacious and clean environment. It is famous for its extremely delicious dipping sauces, which create a special flavor for each dish. The snails here are very large. Must-try dishes when visiting the restaurant include stir-fried fragrant snails with butter, grilled scallops with cheese, and grilled tuna tendons with salt.'),
(26, 40000, 3, '/uploads/images/octhao.png', ' Ốc Thảo', 'Thao Snail ', 'Ốc Thảo nằm ở số 383 đường Vĩnh Khánh. Quán có địa chỉ rất dễ tìm, mặt bằng quán rộng rãi, thoáng mát. Ốc ở đây vô cùng tươi ngon và được chế biến bắt mắt, hấp dẫn. Menu quán rất đa dạng từ ốc nhung, ốc len đến tôm, cua, nghêu.', 'Ốc Thảo is located at 383 Vĩnh Khánh Street. The restaurant has a very easy-to-find address, with a spacious and airy layout. The snails here are extremely fresh and delicious, and they are prepared in an attractive and appealing way. The menu is very diverse, ranging from velvet snails, worm snails to shrimp, crab, and clams.'),
(27, 90000, 4, '/uploads/images/ocdao.png', 'Ốc Đào', 'Dao Snail', 'Ốc Đào nằm ở địa chỉ 232 Vĩnh Khánh. Tuy quán hơi nhỏ nhưng đây là quán ốc bạn không thể bỏ lỡ khi tới phố ẩm thực Vĩnh Khánh. Ốc Đào làm du khách say đắm bởi nguyên liệu tươi ngon, phong phú, nêm nếm rất vừa miệng với công thức gia truyền. Thử ngay ốc đỏ nướng sa tế và ốc mỡ xào me khi đến với Ốc Đào!\r\n\r\n', 'Ốc Đào is located at 232 Vĩnh Khánh. Although the restaurant is a bit small, it is a snail restaurant you cannot miss when visiting Vĩnh Khánh food street. Ốc Đào enchants visitors with fresh, diverse ingredients, seasoned just right according to a family recipe. Try the grilled red snails with satay and stir-fried fat snails with tamarind when you come to Ốc Đào!'),
(28, 120000, 5, '/uploads/images/vuoc.png', 'Vũ Ốc', 'Vu Snail', 'Vũ Ốc nằm ở số 37 đường Vĩnh Khánh là điểm đến quen thuộc với dân sành ăn ốc tại Sài Gòn. Ốc ở đây tươi ngon và sạch sẽ nhất nhì Vĩnh Khánh. Giá trung bình của các món ốc chỉ khoảng 30.000VNĐ. Menu ở đây vô cùng đa dạng với sò điệp nướng trứng, ốc nhảy hấp sả, ốc tỏi nướng muối ớt, ốc hương muối ớt. ', 'Vu Oc, located at 37 Vinh Khanh Street, is a familiar destination for snail lovers in Saigon. The snails here are fresh, delicious, and among the cleanest on Vinh Khanh. The average price of snail dishes is only about 30,000 VND. The menu here is extremely diverse, featuring grilled scallops with egg, lemongrass-steamed jumping snails, garlic snails grilled with salt and chili, and pepper-snails with salt and chili.'),
(29, 55000, 6, '/uploads/images/langquan.png', 'Lãng Quán', 'Lang Restaurant', 'Lãng Quán có 2 chi nhánh nằm đối diện nhau: 38/31 Vĩnh Khánh và 232 Vĩnh Khánh. Quán lúc nào cũng rất đông khách. Nhân viên luôn niềm nở, nhiệt tình. Món ăn vặt đa dạng: giò heo muối chiên giòn, dồi vịt, sụn gà, cà kèo nướng muối ớt, răng mực, lườn vịt xông khói. Các món ăn được dùng kèm nước chấm ngon tuyệt đỉnh. ', 'Lãng Quán has 2 branches located opposite each other: 38/31 Vĩnh Khánh and 232 Vĩnh Khánh. The restaurant is always very crowded. The staff are always friendly and enthusiastic. The snacks are diverse: crispy fried salted pork knuckle, duck blood sausage, chicken cartilage, grilled rice-field eel with chili salt, squid teeth, smoked duck breast. The dishes are served with exquisitely delicious dipping sauces.'),
(30, 30000, 8, '/uploads/images/otxiemquan.png', 'Ớt Xiêm Quán', 'Siam Chili Restaurant', 'Ớt Xiêm Quán nằm ở 568 đường Vĩnh Khánh. Quán được đầu tư trang trí khá đẹp mắt. Món ăn ngon, phù hợp với khẩu vị nhiều người và có giá cả vô cùng hợp lý. Menu đa dạng: cua rang me, bò lúc lắc khoai tây, khô mực chiên nước mắm, khô cá sặc gỏi xoài, mực nướng.', 'Ớt Xiêm Quán is located at 568 Vĩnh Khánh street. The restaurant is invested in and decorated quite attractively. The food is delicious, suits many people\'s tastes, and has very reasonable prices. The menu is diverse: tamarind fried crab, stir-fried beef with potato, dried squid fried with fish sauce, dried snakehead fish with mango salad, grilled squid.'),
(31, 85000, 9, '/uploads/images/buncachaudoc.png', 'Quán bún cá Châu Đốc', 'Chau Doc Fish Noodle Shop', 'Quán bún cá Châu Đốc nằm ở 320/79 đường Vĩnh Khánh. Du khách sẽ vô cùng ấn tượng với nước lèo ở đây. Nước lèo thanh mát, đậm đà hương vị ăn cùng bún, chả cá và cá. Cá có vị nghệ ăn cùng nước chấm chua ngọt sẽ khiến thực khách say đắm quên lối về.', 'Chau Doc fish noodle soup restaurant is located at 320/79 Vinh Khanh Street. Visitors will be extremely impressed with the broth here. The broth is light and refreshing, rich in flavor, served with noodles, fish cakes, and fish. The fish has a turmeric flavor, and enjoyed with sweet and sour dipping sauce, it will make diners enchanted and reluctant to leave.'),
(32, 45000, 10, '/uploads/images/chili.png', 'Chili - Lẩu nướng tự chọn ', 'Chili - Hotpot and grill buffet', 'Chili nằm ở số 232/105 đường Vĩnh Khánh. Chili được thực khách yêu thích bởi giá cả hợp lý và thực đơn đồ nướng tự chọn đa dạng. Các món ăn ở đây được tẩm ướp đậm đà, nêm nếm khéo léo. \r\n\r\nNhững món ăn ngon nhất ở đây phải kể đến là bò cuộn nấm, sườn bò Mỹ sốt tiêu đen, ba chỉ cuộn kim chi, lưỡi vịt nướng. Chili còn có những món gỏi khai vị vô cùng lạ miệng. ', 'Chili is located at 232/105 Vĩnh Khánh Street. Chili is loved by diners for its reasonable prices and diverse buffet-style grilled menu. The dishes here are marinated flavorful and seasoned skillfully.\r\n\r\nThe best dishes here include beef rolls with mushrooms, American beef ribs with black pepper sauce, pork belly rolls with kimchi, and grilled duck tongue. Chili also offers appetizer salads with very unique flavors.'),
(33, 100000, 11, '/uploads/images/quanhoa.png', 'Quán Hỏa', 'Fire Restaurant', 'Nằm ở số 410 Vĩnh Khánh, quán Hỏa là quán lẩu - nướng bình dân thu hút rất nhiều tín đồ ẩm thực. Hương vị vừa miệng, cay cay rất dễ ăn. Salad trộn thanh mát. Heo sa tế, heo nướng, mực nướng sa tế, lẩu hàu kim chi là những món bạn không thể bỏ qua khi ghé thăm quán Hỏa. ', 'Located at 410 Vinh Khanh, Hoa restaurant is a casual hotpot and grill spot that attracts many food enthusiasts. The flavors are savory, slightly spicy, and very easy to eat. The mixed salad is refreshing. Satay pork, grilled pork, grilled satay squid, and kimchi oyster hotpot are dishes you cannot miss when visiting Hoa restaurant.');

-- --------------------------------------------------------

--
-- Table structure for table `location`
--

CREATE TABLE `location` (
  `location_id` bigint(20) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `latitude` double NOT NULL,
  `longitude` double NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `user_id` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `location`
--

INSERT INTO `location` (`location_id`, `name`, `description`, `latitude`, `longitude`, `image_url`, `user_id`) VALUES
(1, 'Ốc Oanh', 'Ốc Oanh - 534 Vĩnh Khánh', 10.74277, 106.69918, 'https://img.com/ocoanh.png', 1),
(2, 'Ốc Sáu Nở', 'Ốc Sáu Nở - 121 Vĩnh Khánh', 10.74351, 106.69971, 'https://img.com/ocsauno.png', 1),
(3, 'Ốc Thảo', 'Ốc Thảo - 383 Vĩnh Khánh', 10.74303, 106.69934, 'https://img.com/octhao.png', 1),
(4, 'Ốc Đào', 'Ốc Đào - 232 Vĩnh Khánh', 10.74327, 106.69952, 'https://img.com/ocdao.png', 1),
(5, 'Vũ Ốc', 'Vũ Ốc - 37 Vĩnh Khánh', 10.7439, 106.69988, 'https://img.com/vuoc.png', 1),
(6, 'Lãng Quán (CN1)', 'Lãng Quán (CN1) - 38/31 Vĩnh Khánh', 10.74386, 106.69984, 'https://img.com/langquan.png', 1),
(7, 'Lãng Quán (CN2)', 'Lãng Quán (CN2) - 232 Vĩnh Khánh', 10.74327, 106.69952, 'https://img.com/langquan.png', 1),
(8, 'Ớt Xiêm Quán', 'Ớt Xiêm Quán - 568 Vĩnh Khánh', 10.7426, 106.69905, 'https://img.com/otxiemquan.png', 1),
(9, 'Bún cá Châu Đốc', 'Bún cá Châu Đốc - 320/79 Vĩnh Khánh', 10.74316, 10.74316, 'https://img.com/buncachaudoc.jpg', 1),
(10, 'Chili', '232/105 Vĩnh Khánh', 10.7432, 106.69947, 'https://img.com/chili.png', 1),
(11, 'Hỏa', 'Hỏa - 410 Vĩnh Khánh ', 10.74295, 106.69928, 'https://img.com/quanhoa.png', 1);

-- --------------------------------------------------------

--
-- Table structure for table `qr_code`
--

CREATE TABLE `qr_code` (
  `qr_id` bigint(20) NOT NULL,
  `qr_value` varchar(255) NOT NULL,
  `location_id` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `qr_code`
--

INSERT INTO `qr_code` (`qr_id`, `qr_value`, `location_id`) VALUES
(3, 'FOOD_24', 1),
(4, 'FOOD_25', 2),
(5, 'FOOD_26', 3),
(6, 'FOOD_27', 4),
(7, 'FOOD_28', 5),
(8, 'FOOD_29', 6),
(9, 'FOOD_30', 8),
(10, 'FOOD_31', 9),
(11, 'FOOD_32', 10),
(12, 'FOOD_33', 11);

-- --------------------------------------------------------

--
-- Table structure for table `qr_scan_log`
--

CREATE TABLE `qr_scan_log` (
  `log_id` bigint(20) NOT NULL,
  `scan_time` datetime DEFAULT current_timestamp(),
  `device_info` varchar(255) DEFAULT NULL,
  `qr_id` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `qr_scan_log`
--

INSERT INTO `qr_scan_log` (`log_id`, `scan_time`, `device_info`, `qr_id`) VALUES
(17, '2026-03-08 02:11:25', 'React Native App', 4),
(18, '2026-03-08 02:19:11', 'React Native App', 4),
(19, '2026-03-08 02:20:26', 'React Native App', 4),
(20, '2026-03-14 06:54:08', 'React Native App', 4),
(21, '2026-03-14 06:57:01', 'React Native App', 4);

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `user_id` bigint(20) NOT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`user_id`, `username`, `password`, `role`) VALUES
(1, 'admin', '$2a$10$ZllQFG35ySL4n7OoGQKkX.BNxopi9JvUKH.FLCbNz7kVkxhK9QrMq', 'ADMIN'),
(2, 'guest', '$2a$10$aw2eKHxcn5eqyYXR7hObeOEEyZNWzzYLRzeL1SlAqxJK0Fh6qF6jm', 'USER');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `audio_guide`
--
ALTER TABLE `audio_guide`
  ADD PRIMARY KEY (`audio_id`),
  ADD KEY `location_id` (`location_id`);

--
-- Indexes for table `food`
--
ALTER TABLE `food`
  ADD PRIMARY KEY (`food_id`),
  ADD KEY `location_id` (`location_id`);

--
-- Indexes for table `location`
--
ALTER TABLE `location`
  ADD PRIMARY KEY (`location_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `qr_code`
--
ALTER TABLE `qr_code`
  ADD PRIMARY KEY (`qr_id`),
  ADD UNIQUE KEY `qr_value` (`qr_value`),
  ADD KEY `location_id` (`location_id`);

--
-- Indexes for table `qr_scan_log`
--
ALTER TABLE `qr_scan_log`
  ADD PRIMARY KEY (`log_id`),
  ADD KEY `qr_id` (`qr_id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `audio_guide`
--
ALTER TABLE `audio_guide`
  MODIFY `audio_id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `food`
--
ALTER TABLE `food`
  MODIFY `food_id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `location`
--
ALTER TABLE `location`
  MODIFY `location_id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `qr_code`
--
ALTER TABLE `qr_code`
  MODIFY `qr_id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `qr_scan_log`
--
ALTER TABLE `qr_scan_log`
  MODIFY `log_id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `user_id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `audio_guide`
--
ALTER TABLE `audio_guide`
  ADD CONSTRAINT `audio_guide_ibfk_1` FOREIGN KEY (`location_id`) REFERENCES `location` (`location_id`);

--
-- Constraints for table `food`
--
ALTER TABLE `food`
  ADD CONSTRAINT `food_ibfk_1` FOREIGN KEY (`location_id`) REFERENCES `location` (`location_id`);

--
-- Constraints for table `location`
--
ALTER TABLE `location`
  ADD CONSTRAINT `location_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`);

--
-- Constraints for table `qr_code`
--
ALTER TABLE `qr_code`
  ADD CONSTRAINT `qr_code_ibfk_1` FOREIGN KEY (`location_id`) REFERENCES `location` (`location_id`);

--
-- Constraints for table `qr_scan_log`
--
ALTER TABLE `qr_scan_log`
  ADD CONSTRAINT `qr_scan_log_ibfk_1` FOREIGN KEY (`qr_id`) REFERENCES `qr_code` (`qr_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
