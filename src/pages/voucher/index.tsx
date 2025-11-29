import React, { Suspense } from 'react';
import { Page, Box, Button, Text } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { vouchersState } from '@/state'; // Import atom mới

// --- COMPONENT CHÍNH (Hiển thị dữ liệu sau khi tải) ---
function VoucherPageContent() {
  // Lấy dữ liệu Voucher từ Google Sheet
  const vouchers = useAtomValue(vouchersState);
  const navigate = useNavigate();
  
  // Helper để format giá
  const formatDiscount = (value: number) => {
      if (value >= 1000) return value.toLocaleString('vi-VN') + ' VNĐ';
      return value + '%'; // Nếu bạn muốn hỗ trợ giảm theo %
  }

  if (vouchers.length === 0) {
    return (
      <Box className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm">
        <Text className="text-gray-600 mb-6">Hiện tại không có mã giảm giá nào.</Text>
        <Button fullWidth onClick={() => navigate("/")}>Trở về Trang Chủ</Button>
      </Box>
    );
  }

  return (
    <Box className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm">
      <Text.Title className="text-primary mb-4 text-2xl">
        🎁 Ưu Đãi Dành Cho Khách Hàng Cũ 🎁
      </Text.Title>
      
      {vouchers.map((v, index) => (
        <div 
          key={index} 
          className="border-2 border-dashed border-danger p-3 mb-4 rounded-lg bg-red-50 hover:bg-red-100 transition-colors cursor-copy"
        >
          <Text className="text-danger text-3xl font-bold">
            {v.code}
          </Text>
          <Text size="small" className="mt-1 text-gray-700">
            {v.description}
          </Text>
          <Text size="xSmall" className="mt-1 text-gray-500">
            Áp dụng cho đơn từ {v.minOrder.toLocaleString('vi-VN')} VNĐ
          </Text>
        </div>
      ))}
      
      <Button 
        fullWidth 
        variant="primary" 
        size="large"
        className="mt-6"
        onClick={() => navigate("/")} 
      >
        Mua sắm ngay
      </Button>
    </Box>
  );
}

// --- WRAPPER (Xử lý Loading và Lỗi) ---
export default function VoucherPage() {
  return (
    <Page className="p-4 flex flex-col items-center justify-center text-center bg-gray-100">
      <Suspense fallback={
        <Box className="p-6 rounded-xl bg-white w-full max-w-sm shadow-lg">
          <Text.Title>Đang tải ưu đãi...</Text.Title>
        </Box>
      }>
        <VoucherPageContent />
      </Suspense>
    </Page>
  );
}