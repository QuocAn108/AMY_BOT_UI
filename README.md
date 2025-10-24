# AMY_BOT_UI

Một dự án mẫu React + TypeScript được khởi tạo bằng Vite. README này giúp bạn nhanh chóng hiểu cấu trúc, công nghệ sử dụng và cách chạy dự án trên máy phát triển.

## Tổng quan

Dự án là một UI nhỏ cho ứng dụng (AMY_BOT_UI) dùng React + TypeScript, dựng bằng Vite để có tốc độ phát triển nhanh (HMR). CSS được xử lý bằng Tailwind CSS và PostCSS. ESLint được cấu hình để giữ cho mã sạch và nhất quán.

### Điểm nổi bật

- Khởi tạo với Vite (dev server nhanh, build nhanh)
- React + TypeScript
- Tailwind CSS cho styling tiện lợi
- PostCSS config có sẵn
- ESLint cấu hình cơ bản

## Công nghệ (Tech stack)

- Node.js (phiên bản LTS được khuyến nghị)
- Vite
- React
- TypeScript
- Tailwind CSS
- PostCSS
- ESLint

> Ghi chú: Các cấu hình cụ thể (ví dụ `tailwind.config.cjs`, `postcss.config.cjs`, `eslint.config.js`, `tsconfig.*.json`) có trong repository.

## Yêu cầu trước khi chạy

- Node.js (14+ hoặc 16+ LTS được khuyến nghị)
- npm hoặc yarn/pnpm (ví dụ hướng dẫn bên dưới dùng npm)

## Cài đặt & chạy (PowerShell)

Mở terminal (PowerShell) tại thư mục dự án và chạy:

```powershell
# Cài dependencies
npm install

# Chạy dev server (mở http://localhost:5173 mặc định)
npm run dev

# Build để deploy
npm run build

# Xem bản build tĩnh (preview)
npm run preview
```

Lưu ý: Nếu bạn dùng yarn hoặc pnpm, thay `npm` bằng `yarn` hoặc `pnpm` tương ứng.

## Scripts phổ biến

- `dev` — khởi chạy Vite dev server
- `build` — build production
- `preview` — preview bản build
- `lint` — chạy ESLint (nếu cấu hình script này trong `package.json`)

(Các script chính xác được định nghĩa trong `package.json` của dự án.)

## Cấu trúc thư mục chính

Một số file/thư mục quan trọng:

- `index.html` — entry HTML
- `src/` — mã nguồn ứng dụng
  - `main.tsx` — điểm bắt đầu React
  - `App.tsx`, `App.css`, `index.css` — component gốc và styling
  - `components/` — các component tái dùng: `Button.tsx`, `Input.tsx`, `Switch.tsx`, `Attachments.tsx`
- `public/` — tài nguyên tĩnh
- `tailwind.config.cjs` — cấu hình Tailwind
- `postcss.config.cjs` — cấu hình PostCSS
- `tsconfig.*.json` — cấu hình TypeScript
- `eslint.config.js` — cấu hình ESLint

## Thực hành phát triển

- Thêm component trong `src/components`.
- Tách logic ra hooks nếu cần (ví dụ `src/hooks/`).
- Giữ TypeScript strict ở mức có thể để phát hiện lỗi sớm.

## Đóng góp

1. Fork repository
2. Tạo branch feature: `git checkout -b feat/my-feature`
3. Commit thay đổi rõ ràng
4. Tạo Pull Request

Vui lòng đảm bảo code tuân theo các quy tắc lint và không phá vỡ build.

## Các bước cải thiện gợi ý (next steps)

- Thêm hướng dẫn testing (Jest/React Testing Library).
- Thiết lập CI (GitHub Actions) để chạy lint & test trên PR.
- Bổ sung hướng dẫn deploy nếu có nền tảng hosting cụ thể.

## License

Mặc định không có license cụ thể trong file này — nếu bạn muốn public, hãy thêm `LICENSE` (ví dụ MIT) hoặc cập nhật theo nhu cầu tổ chức.

---

Nếu bạn muốn, mình có thể mở rộng README với phần hướng dẫn chi tiết về lint rules, cấu hình Tailwind hay ví dụ component. Bạn muốn thêm phần nào nữa không?
