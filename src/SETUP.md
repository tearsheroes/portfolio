# Portfolio Auto-Deploy Setup

## Bước 1: Cài đặt Vercel CLI
```bash
npm install -g vercel
```

## Bước 2: Login Vercel
```bash
vercel login
```
(Nhập email của anh)

## Bước 3: Deploy
```bash
cd portfolio
vercel --yes
```

## Bước 4: Kết nối GitHub (Optional)
Sau khi deploy lần đầu, Vercel sẽ hỏi có muốn kết nối GitHub không.
- Chọn "Yes"
- Chọn repo hoặc tạo repo mới
- Từ đó mỗi lần push code, Vercel sẽ tự deploy!

---

## 🎉 Tự động hoàn toàn:
1. Chỉ cần chạy 3 lệnh trên
2. Lần đầu sẽ có vài prompt yêu cầu xác nhận
3. Từ lần sau: `git push` = auto deploy!

---

## Lưu ý:
- Cần có tài khoản Vercel.com
- GitHub CLI (gh) nếu muốn tạo repo tự động
