
import { useAtomValue } from "jotai";
import { cartTotalState, shippingAddressState } from "@/state";
import { formatPrice } from "@/utils/format";
import Section from "@/components/section";
import HorizontalDivider from "@/components/horizontal-divider";

export default function CartSummary() {
  // 1. FIX DESTRUCTURING: Lấy tất cả các trường cần thiết trong một lần gọi
  const { subtotal, shippingFee, totalAmount } = useAtomValue(cartTotalState);
  
  // Logic kiểm tra phí ship
  const isFreeShipping = shippingFee === 0;

  return (
    <Section title="Thanh toán" className="rounded-lg">
      <div className="px-4 py-2 space-y-4">
        <table className="table w-full text-sm [&_th]:text-left [&_th]:text-xs [&_th]:text-inactive [&_th]:font-medium [&_td]:text-right">
          <tbody>
            <tr>
              <th>Tạm tính</th>
              {/* 2. FIX: Hiển thị Subtotal (tổng tiền hàng) */}
              <td>{formatPrice(subtotal)}</td> 
            </tr>
            <tr>
              <th>Phí vận chuyển</th>
              {/* 3. FIX LOGIC: Hiển thị "Miễn phí" nếu fee=0, ngược lại hiển thị số tiền phí */}
              <td>
                {isFreeShipping 
                  ? "Miễn phí" // Hiển thị "Miễn phí" khi shippingFee = 0
                  : formatPrice(shippingFee) // Hiển thị 30.000 VNĐ
                }
              </td>
            </tr>
          </tbody>
        </table>
        <HorizontalDivider />
        <div className="flex justify-between font-medium text-sm">
          <div>Tổng thanh toán</div>
          {/* Tổng cuối cùng (subtotal + ship) */}
          <div>{formatPrice(totalAmount)}</div> 
        </div>
      </div>
    </Section>
  );
}