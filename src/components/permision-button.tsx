
import toast from "react-hot-toast";
import { openPermissionSetting } from "zmp-sdk/apis";
import { Button } from "zmp-ui";


export default function PermisionButton() {
    const openPrivacy = () => {
        openPermissionSetting();
      };
    const handlePermision = async () => {
        try {
            // 1. RESET TẤT CẢ ATOMS CỤC BỘ VỀ GIÁ TRỊ BAN ĐẦU
            // setCart([]); 
            // setVoucherDiscount(0); 
            // setShippingAddress(undefined); 
            // setPaymentMethod("cod");

            // 2. 💥 FIX LỖI: XÓA LOCAL STORAGE MẠNH MẼ VÀ THUẦN TÚY
            // (Xóa dữ liệu persistence của Jotai và ZMP)
            // await nativeStorage.clear()
            // localStorage.clear(); 
            // sessionStorage.clear(); // Tùy chọn, nếu bạn dùng sessionStorage

            // Chuyển hướng người dùng và thông báo thành công
            // closeApp();
            // navigate('/'); 
          
            toast.success("Đăng xuất thành công. Dữ liệu đã được xóa.");
            
        } catch (error) {
            console.error("Lỗi đăng xuất:", error);
            toast.error("Không thể xóa dữ liệu cục bộ.");
        }
    };

    return (
        <Button 
            // variant="danger" 
            size="small" 
            fullWidth
            onClick={openPrivacy}
            className="mt-6"
        >
           Quyền và Đăng xuất
        </Button>
    );
}