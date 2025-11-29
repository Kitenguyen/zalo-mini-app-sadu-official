import { useState } from 'react';
import Section from "@/components/section";
import { VoucherIcon } from "@/components/vectors";
import { Input, Button, Icon, Text } from "zmp-ui"; // Đã xóa Tag
import { useAtomValue, useSetAtom } from 'jotai'; 
import toast from 'react-hot-toast';
import { cartTotalState, voucherDiscountState } from '@/state'; 
import { formatPrice } from '@/utils/format';

const GOOGLE_SHEET_API = "https://script.google.com/macros/s/AKfycbzjCxkD2_1pOiu41CWoehXjc9gB5CW5HPKXL-eT5zDypVPXU6WCW1SepJXmoMyv8Cg/exec"; 

// ⚠️ ĐỊNH NGHĨA HẰNG SỐ CHO ĐIỀU KIỆN TIÊN QUYẾT TRÊN FRONTEND
// Cần khớp với điều kiện của mã voucher bạn đang kiểm tra (ví dụ: FREE250)
const MIN_ORDER_FOR_FREE250 = 250000; // 250.000 VND

export default function ApplyVoucher() {
  const [voucherCode, setVoucherCode] = useState("");
  const [loading, setLoading] = useState(false);
  
  const total = useAtomValue(cartTotalState);
  const appliedDiscount = useAtomValue(voucherDiscountState);
  const setVoucherDiscount = useSetAtom(voucherDiscountState);
  
  const [appliedCode, setAppliedCode] = useState(""); 

  // Hàm xử lý áp dụng voucher
  const handleApplyVoucher = async () => {
    const trimmedCode = voucherCode.trim();

    if (trimmedCode === "") {
      toast.error("Vui lòng nhập mã giảm giá.");
      return;
    }
    
    // 💥 KIỂM TRA ĐIỀU KIỆN TIÊN QUYẾT (FRONTEND VALIDATION)
    const upperCaseCode = trimmedCode.toUpperCase();

    // 💡 Logic: Nếu là mã FREE250 VÀ tổng tiền chưa đạt mức tối thiểu, thì chặn.
    if (upperCaseCode === 'FREE250' && total.totalAmount < MIN_ORDER_FOR_FREE250) {
      toast.error(`Mã ${upperCaseCode} yêu cầu đơn hàng tối thiểu ${formatPrice(MIN_ORDER_FOR_FREE250)}.`);
      return; // Dừng ngay lập tức, không gọi API
    }
    // Lưu ý: Nếu có nhiều mã có MinOrder khác nhau, bạn phải dùng logic phức tạp hơn
    // hoặc chỉ kiểm tra những mã có điều kiện cứng trên Frontend.

    setLoading(true);
    
    try {
      // Gọi API sau khi đã pass qua Frontend check
      const response = await fetch(`${GOOGLE_SHEET_API}?type=validate_voucher`, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ code: trimmedCode, totalAmount: total.totalAmount })
      });
      const result = await response.json();
      
      // Cập nhật State theo phản hồi từ Backend
      if (result.isValid) {
        setVoucherDiscount(result.discount); 
        setAppliedCode(upperCaseCode);
        toast.success(`Áp dụng mã ${upperCaseCode} thành công! Giảm ${formatPrice(result.discount)}`);
        
      } else {
        setVoucherDiscount(0);
        setAppliedCode("");
        toast.error(result.message || "Mã giảm giá không hợp lệ hoặc đã hết hạn.");
      }
    } catch (error) {
      console.error("Voucher API Error:", error);
      toast.error("Lỗi kết nối API giảm giá.");
    } finally {
      setLoading(false);
    }
  };

  // Hàm xử lý gỡ bỏ voucher
  const handleRemoveVoucher = () => {
    setVoucherDiscount(0);
    setAppliedCode("");
    setVoucherCode("");
    toast("Đã gỡ bỏ mã giảm giá.", { icon: '✖️' });
  };


  return (
    <Section title="Mã giảm giá" className="rounded-lg">
      <div className="bg-white p-4 space-y-3">
        <div className="flex items-center space-x-2">
          <VoucherIcon />
          <Text.Title size="small" className="flex-1">Nhập mã Voucher</Text.Title>
        </div>
        
        {/* KHỐI NHẬP LIỆU */}
        <div className="flex space-x-2">
          <Input
            type="text"
            placeholder="Nhập mã khuyến mãi"
            value={voucherCode}
            onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
            className="flex-1 rounded-lg h-10"
            disabled={appliedDiscount > 0} 
          />
          <Button 
            className='h-10 mt-1'
            variant="primary" 
            size="small" 
            onClick={appliedDiscount > 0 ? handleRemoveVoucher : handleApplyVoucher}
            loading={loading}
            // Button sẽ chuyển từ Áp dụng sang Hủy
            disabled={loading || (appliedDiscount === 0 && voucherCode.trim() === "")}
          >
            {appliedDiscount > 0 ? "Hủy mã" : "Áp dụng"}
          </Button>
        </div>
        
        {/* HIỂN THỊ MÃ ĐÃ ÁP DỤNG (Thay thế Tag bằng div) */}
        {appliedDiscount > 0 && (
          <div className="flex items-center gap-2 pt-2">
            <Text size="xSmall" className="text-gray-600">Đã áp dụng:</Text>
            
            <div 
              // Style tương đương với component Tag: nền nhạt, chữ đậm, bo tròn
              className="bg-primary-lighter text-primary font-medium text-xs flex items-center px-2 py-0.5 rounded-full border border-primary/50"
            >
              {appliedCode} (-{formatPrice(appliedDiscount)})
              
              {/* Nút Xóa (Close Button) */}
              <button 
                className="ml-1.5 p-0.5 rounded-full hover:bg-primary/20 transition-colors"
                onClick={handleRemoveVoucher}
              >
                <Icon icon="zi-close" size={12} />
              </button>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}