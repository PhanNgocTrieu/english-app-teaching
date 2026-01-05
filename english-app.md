# Kế hoạch phát triển Webapp Học và Dạy Tiếng Anh

## 1. Phân tích đối tượng người dùng

- **Học viên (Learner):** Tìm kiếm khóa học, luyện kỹ năng (Nghe, Nói, Đọc, Viết), làm bài kiểm tra, theo dõi tiến độ.
- **Giáo viên (Teacher):** Tạo khóa học, soạn giáo án, chấm bài, quản lý lớp học trực tuyến.
- **Quản trị viên (Admin):** Quản lý người dùng, kiểm duyệt nội dung, thống kê doanh thu.

## 2. Tính năng cốt lõi (MVP)

### Dành cho Học viên

- **Hệ thống bài học:** Video, văn bản, audio và bài tập tương tác.
- **Luyện tập thông minh:** Flashcards (SRS), bài tập điền từ, trắc nghiệm.
- **Luyện nói AI:** Tích hợp Speech-to-Text để nhận xét phát âm.
- **Lộ trình cá nhân hóa:** Đề xuất bài học dựa trên trình độ đầu vào.

### Dành cho Giáo viên

- **Course Builder:** Công cụ tạo bài giảng đa phương tiện.
- **Quản lý lớp học:** Theo dõi điểm số và mức độ hoàn thành của học viên.
- **Tương tác trực tiếp:** Tích hợp Zoom/Google Meet hoặc Chatbox.

## 3. Hệ thống Khóa học & Nội dung giảng dạy

### Phân loại Khóa học

- **Tiếng Anh Giao tiếp:** Tập trung phản xạ, phát âm chuẩn IPA, tình huống thực tế.
- **Luyện thi Chứng chỉ:** TOEIC (2 kỹ năng & 4 kỹ năng), IELTS (Academic & General), VSTEP.
- **Tiếng Anh Chuyên ngành:** Tiếng Anh công sở, CNTT, Du lịch - Khách sạn.
- **Ngữ pháp trọng tâm:** Hệ thống từ cơ bản đến nâng cao (12 thì, câu điều kiện, mệnh đề quan hệ...).

### Cấu trúc Nội dung một Bài học

1.  **Warm-up:** Video ngắn hoặc trò chơi từ vựng khởi động.
2.  **Theory (Lý thuyết):** Bài giảng video + File PDF tóm tắt kiến thức.
3.  **Practice (Luyện tập):**
    - Ngữ pháp: Bài tập trắc nghiệm, sửa lỗi sai.
    - Từ vựng: Flashcards, nối từ.
    - Kỹ năng: Nghe chép chính tả, đọc hiểu.
4.  **Production (Ứng dụng):** Bài tập ghi âm nói hoặc viết đoạn văn ngắn.
5.  **Assessment (Kiểm tra):** Quiz ngắn 5-10 câu đánh giá mức độ hiểu bài.

### Kế hoạch Biên soạn Nội dung (Content Pipeline)

- **Tuần 1-2:** Xây dựng khung chương trình (Syllabus) cho khóa Ngữ pháp cơ bản và Giao tiếp sơ cấp.
- **Tuần 3-6:** Quay dựng video bài giảng và thiết kế bộ câu hỏi trắc nghiệm tương ứng.
- **Tuần 7-8:** Biên soạn kho dữ liệu từ vựng (3000 từ thông dụng) và bài tập bổ trợ.
- **Định kỳ:** Cập nhật đề thi thử (Mock Test) sát với cấu trúc đề thi thật hàng tháng.

## 4. Công nghệ đề xuất (Tech Stack)

- **Frontend:** React.js hoặc Next.js (SEO tốt), Tailwind CSS.
- **Backend:** Node.js (Express) hoặc Python (FastAPI/Django).
- **Database:** PostgreSQL (Dữ liệu quan hệ) + Redis (Caching).
- **Lưu trữ:** AWS S3 (Video/Hình ảnh bài giảng).
- **AI Integration:** OpenAI API (GPT-4 cho hội thoại, Whisper cho nhận diện giọng nói).

## 5. Cấu trúc dữ liệu cơ bản

- `Users`: id, role, email, password, profile.
- `Courses`: id, teacher_id, category (grammar/toeic/...), title, description, price.
- `Lessons`: id, course_id, content_type, data_url, order_index.
- `Enrollments`: id, student_id, course_id, progress.
- `Quizzes`: id, lesson_id, questions, answers.

## 6. Lộ trình phát triển (Roadmap)

- **Giai đoạn 1 (Tháng 1-2):** Thiết kế UI/UX và xây dựng tính năng xác thực, quản lý hồ sơ. Song song biên soạn Syllabus.
- **Giai đoạn 2 (Tháng 3-4):** Phát triển hệ thống quản lý khóa học và trình phát bài giảng. Hoàn thiện nội dung khóa Ngữ pháp.
- **Giai đoạn 3 (Tháng 5):** Tích hợp AI luyện nói và hệ thống bài tập trắc nghiệm. Đẩy mạnh sản xuất nội dung video.
- **Giai đoạn 4 (Tháng 6):** Kiểm thử (Beta Test), tối ưu hóa hiệu năng và triển khai (Deploy).
