import { MathLabClient } from '@/components/math-lab-client'

export const metadata = {
  title: 'Siêu Phòng Lab Đa Môn (Toán · Lý · Hóa · Sinh · Văn & Anh) · Thầy Hịp Academy',
  description:
    'Phòng Lab tương tác đa môn Lớp 1–12: tự gõ hàm số f(x) + 3D Oxyz, thí nghiệm Vật lí 60fps, phân tử Hóa 3D & pha chế, ADN 3D & bảng Punnett Mendel, Ngữ văn & Tiếng Anh có loa đọc.',
}

export default function MathLabPage() {
  return <MathLabClient />
}
