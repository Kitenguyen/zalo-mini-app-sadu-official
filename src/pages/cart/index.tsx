import CartList from "./cart-list";
import ApplyVoucher from "./apply-voucher";
import CartSummary from "./cart-summary";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import {
  cartState,
  cartTotalState,
  paymentMethodState,
  shippingAddressState,
  userInfoState,
  voucherDiscountState,
} from "@/state";
import { EmptyCart } from "@/components/empty";
import Delivery from "./delivery";
import HorizontalDivider from "@/components/horizontal-divider";
// import Pay from "./pay";

import toast from "react-hot-toast";
import { formatPrice } from "@/utils/format";
import { useNavigate } from "react-router-dom";
import { Box, Button, Radio, Text, useSnackbar } from "zmp-ui";
import { useState } from "react";

export default function CartPage() {
  // const cart = useAtomValue(cartState);
  // ⚠️ CẤU HÌNH GOOGLE SHEET URL CỦA BẠN Ở ĐÂY
  const GOOGLE_SHEET_URL =
    "https://script.google.com/macros/s/AKfycbwWcH5UvX0aQh_SqFjMyQrUjYofkhDRKsp_LIZ43fCO3lgzkNShZaUvCE3yIeaTxhqF/exec";

  const [cart, setCart] = useAtom(cartState);
  const total = useAtomValue(cartTotalState);
  // State mới cho thanh toán
  const [paymentMethod, setPaymentMethod] = useAtom(paymentMethodState);
  const shippingAddress = useAtomValue(shippingAddressState);

  const userInfo = useAtomValue(userInfoState);

  const navigate = useNavigate();
  const { openSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);
  // ⚠️ KHAI BÁO SETTER CHO VOUCHER DISCOUNT
  const setVoucherDiscount = useSetAtom(voucherDiscountState);

  // Hàm xử lý đặt hàng (Logic gộp từ Checkout sang)
  const handleOrder = async () => {
    if (total.totalItems === 0) {
      openSnackbar({ text: "Giỏ hàng đang trống", type: "error" });
      return;
    }

    if (!shippingAddress) {
      toast.error("Vui lòng điền địa chỉ, thông tin nhận hàng !");
      // openSnackbar({ text: "Vui lòng chọn địa chỉ nhận hàng", type: "error" });
      return;
    }

    setLoading(true);

    const orderId = `DH${Math.floor(Math.random() * 100000)}`;
    const productSummary = cart
      .map((item) => `${item.product.name} (x${item.quantity})`)
      .join(", ");

    const orderData = {
      id: orderId,
      customer: {
        name: shippingAddress.name || "Khách hàng",
        phone: shippingAddress.phone || "",
        address: `${shippingAddress.alias} - ${shippingAddress.address}`,
      },
      productSummary: productSummary,
      total: total.totalAmount,
      paymentMethod: paymentMethod,
      createdAt: new Date().toLocaleString("vi-VN"),
    };

    try {
      if (GOOGLE_SHEET_URL && !GOOGLE_SHEET_URL.includes("XXXXXX")) {
        await fetch(GOOGLE_SHEET_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        });
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));
      setCart([]);
      setVoucherDiscount(0); // ĐẶT LẠI GIẢM GIÁ VỀ 0 💥
      navigate("/result", { state: { orderId } });
    } catch (error) {
      console.error(error);
      openSnackbar({ text: "Có lỗi xảy ra, vui lòng thử lại", type: "error" });} finally {
        setLoading(false);
      }
    };
  
    if (!cart.length) {
      return <EmptyCart />;
    }
    return (
      <div className="w-full h-full flex flex-col">
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2">
          <Delivery />
          <CartList />
          <ApplyVoucher />
          <CartSummary />
  
          <div className="bg-white rounded-xl p-4 space-y-3">
            <Text.Title size="small">Phương thức thanh toán</Text.Title>
            <Radio.Group
              value={paymentMethod}
              onChange={(val) => setPaymentMethod(val as "cod" | "banking")}
              className="flex flex-col gap-2"
            >
              <div
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => setPaymentMethod("cod")}
              >
                <Radio value="cod" />
                <Box>
                  <Text size="normal" className="font-medium">
                    Tiền mặt (COD)
                  </Text>
                  <Text size="xSmall" className="text-gray-500">
                    Thanh toán khi nhận hàng
                  </Text>
                </Box>
              </div>
              {/* <div
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => setPaymentMethod("banking")}
              >
                <Radio value="banking" />
                <Box>
                  <Text size="normal" className="font-medium">
                    Chuyển khoản
                  </Text>
                  <Text size="xSmall" className="text-gray-500">
                    VietQR / Momo
                  </Text>
                </Box>
              </div> */}
            </Radio.Group>
          </div>
        </div>
        <HorizontalDivider />
        {/* --- THAY THẾ COMPONENT <Pay /> BẰNG CODE TRỰC TIẾP --- */}
        <div className="bg-white p-4 safe-area-bottom">
          <div className="flex justify-between items-center mb-3">
            <Text size="small" className="text-gray-500">
              Tổng cộng:
            </Text>
            <Text.Title size="large" className="text-red-600 font-bold">
              {formatPrice(total.totalAmount)}
            </Text.Title>
          </div>
          <Button
            fullWidth
            size="large"
            onClick={handleOrder}
            loading={loading}
            disabled={loading}
          >
            {loading ? "Đang xử lý..." : "Đặt hàng ngay"}
          </Button>
        </div>
      </div>
    );
  }