import { MathLabClient } from '@/components/math-lab-client'

export const metadata = {
  title: 'Lab Mô Phỏng Đồ Thị 2D & Hình Học 3D · HCM-EduMaster',
  description:
    'Phòng Lab tương tác trực quan: mô phỏng đồ thị hàm số 2D kéo tham số m, xoay tự do 360° các khối hình học không gian 3D & Oxyz, và bảng vẽ hình phẳng.',
}

export default function MathLabPage() {
  return <MathLabClient />
}
