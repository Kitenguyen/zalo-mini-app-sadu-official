// src/pages/result/index.tsx
import React, { FC } from "react";
import { Page, Box, Text, Button } from "zmp-ui";
import { useLocation, useNavigate } from "react-router-dom";
import { useAtomValue, useSetAtom } from "jotai"; // <-- Dùng Jotai
import { paymentMethodState, cartState, cartTotalState } from "@/state";

const MY_BANK = {
  BANK_ID: "MB",
  ACCOUNT_NO: "0359066728", // Sửa lại số của bạn
  ACCOUNT_NAME: "DANG VAN THINH",
  TEMPLATE: "compact",
};

const ResultPage: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  // ⚠️ LẤY ID ĐƠN HÀNG TỪ STATE ĐÃ ĐƯỢC TRUYỀN TỪ TRANG GIỎ HÀNG
  const orderId = location.state?.orderId || "Mã đơn không xác định";

  // Chỉ lấy giá trị để hiển thị
  const paymentMethod = useAtomValue(paymentMethodState);
  const { totalAmount } = useAtomValue(cartTotalState);

  // Hàm setAtom dùng để ghi đè state giỏ hàng thành rỗng
  const setCart = useSetAtom(cartState);

  // const orderId = `DH${Math.floor(Math.random() * 100000)}`;
  const qrUrl = `https://img.vietqr.io/image/${MY_BANK.BANK_ID}-${
    MY_BANK.ACCOUNT_NO
  }-${
    MY_BANK.TEMPLATE
  }.png?amount=${totalAmount}&addInfo=${orderId}&accountName=${encodeURIComponent(
    MY_BANK.ACCOUNT_NAME
  )}`;

  const handleHome = () => {
    setCart([]); // Reset giỏ hàng về mảng rỗng
    navigate("/");
  };

  return (
    <Page className="bg-white flex flex-col items-center pt-10 px-4">
      <Box className="mb-4 text-green-500">
        <Text.Title className="text-center text-xl font-bold">
          Đặt hàng thành công!
        </Text.Title>
      </Box>
      <Text className="text-gray-500 mb-6">Mã đơn: {orderId}</Text>

      {paymentMethod === "banking" ? (
        <Box className="w-full bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <Text.Header className="text-blue-800 mb-2">
            Quét mã để thanh toán
          </Text.Header>
          <div className="bg-white p-2 rounded-lg inline-block shadow-sm mb-3">
            <img
              src={qrUrl}
              alt="VietQR"
              className="w-48 h-48 object-contain"
            />
          </div>
          <Text size="xSmall" className="text-gray-500 mb-2">
            Số tiền:{" "}
            {new Intl.NumberFormat("vi-VN", {
              style: "currency",
              currency: "VND",
            }).format(totalAmount)}
          </Text>
          <Button fullWidth className="mt-4" onClick={handleHome}>
            Tôi đã chuyển khoản
          </Button>
        </Box>
      ) : (
        <Box className="text-center w-full">
          <Text className="mb-6">
            Vui lòng chuẩn bị tiền mặt khi nhận hàng.
          </Text>
          <Button fullWidth onClick={handleHome}>
            Về trang chủ
          </Button>
        </Box>
      )}
    </Page>
  );
};

export default ResultPage;
