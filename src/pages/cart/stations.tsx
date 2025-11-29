import { Page, Header, Box, Text, Icon, Button } from "zmp-ui";
import { useAtomValue } from "jotai";
// ⚠️ Import settingsState và các dependencies khác
import { settingsState } from "@/state";
import { Suspense } from 'react';


// ⚠️ XÓA CÁC HẰNG SỐ CỨNG NÀY (STORE_COVER_IMAGE, STORE_LOGO_IMAGE, v.v...)


// TỌA ĐỘ SHOP CỦA BẠN (Cần giữ lại)
const SHOP_LATITUDE = 20.892593359272144; 
const SHOP_LONGITUDE = 105.69951845875354;
const SHOP_NAME = "Công ty cổ phần nông nghiệp công nghệ cao Thăng Long";
const STORE_ADDRESS = "Đại Yên - Chương Mỹ - Thành Phố Hà Nội";
const STORE_HOTLINE = "19008952";


const handleNavigateStandard = () => {
    // ... (Hàm chỉ đường giữ nguyên)
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${SHOP_LATITUDE},${SHOP_LONGITUDE}&destination_action=navigate&travelmode=driving`;
    window.open(googleMapsUrl);
};


function StoreInfoContent() {
    // ⚠️ LẤY DỮ LIỆU TỪ ATOM SETTINGS
    const settings = useAtomValue(settingsState); 

    // Sử dụng giá trị từ settings
    const currentCoverImage = settings.coverImageUrl;
    const currentLogoImage = settings.logoUrl;

    return (
        <div className="p-4 space-y-2 flex flex-col">
            {/* 1. Ảnh bìa & Logo */}
            <div className="relative w-full h-48">
                <img
                    src={currentCoverImage} // ⚠️ DÙNG DỮ LIỆU TỪ STATE
                    className="w-full h-full object-cover"
                    alt="Store Cover"
                />
                {/* Logo tròn đè lên ảnh bìa */}
                <div className="absolute -bottom-8 left-4 border-4 border-white rounded-full overflow-hidden w-20 h-20 bg-white shadow-md z-10">
                    <img 
                        src={currentLogoImage} // ⚠️ DÙNG DỮ LIỆU TỪ STATE
                        alt="Store Logo" 
                        width={"100%"} 
                        className="w-full h-full object-contain"
                    />
                </div>
            </div>

            {/* 2. Thông tin chính */}
            <div className="pt-10 px-4 pb-4">
                <Text.Title size="large" className="font-bold text-gray-800">{"SADU OFFICIAL"}</Text.Title>
                <Text size="small" className="text-gray-500 mt-1">
                    SADU là đơn vị có vùng dược liệu lớn nhất cả nước. Chúng tôi luôn cố gắng tạo ra những sản phẩm để bảo vệ sức khỏe như: Cà gai leo, khôi đốm, hoàn ngọc.. Những sản phẩm này chúng tôi tự sản xuất và bán tới tận tay người tiêu dùng với tiêu chí: Sạch và không chất bảo quản, nó hoàn toàn khác biệt so với các sản phẩm thông thường ngoài thị trường.... Để đáp ứng mọi nhu cầu của khách hàng.
                </Text>

                <div className="mt-3 flex flex-wrap gap-2">
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium border border-green-200">
                        Đang mở cửa
                    </span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full border border-gray-200">
                        08:00 - 22:00
                    </span>
                </div>
            </div>

            <div className="h-2 bg-gray-50 w-full" />

            {/* 3. Chi tiết liên hệ */}
            <Box className="p-4 space-y-5">
                <Text.Title size="small" className="font-bold uppercase text-gray-500 text-xs">Thông tin liên hệ</Text.Title>

                <div className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                        <Icon icon="zi-location" size={18} />
                    </div>
                    <div>
                        <Text size="normal" className="font-medium">Địa chỉ</Text>
                        <Text size="small" className="text-gray-500">{STORE_ADDRESS}</Text>
                    </div>
                </div>

                <div className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-full bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0">
                        <Icon icon="zi-call" size={18} />
                    </div>
                    <div>
                        <Text size="normal" className="font-medium">Hotline</Text>
                        <Text size="small" className="text-gray-500 font-mono">{STORE_HOTLINE}</Text>
                    </div>
                </div>

                <div className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center flex-shrink-0">
                        <Icon icon="zi-clock-1" size={18} />
                    </div>
                    <div>
                        <Text size="normal" className="font-medium">Giờ hoạt động</Text>
                        <Text size="small" className="text-gray-500">Thứ 2 - Chủ nhật: 08:00 - 22:00</Text>
                    </div>
                </div>
            </Box>

            {/* 4. Bản đồ & Nút chỉ đường */}
      <Box className="p-4 pt-0 pb-40">
        <div className="w-full h-40 bg-gray-100 rounded-xl border border-gray-200 flex flex-col items-center justify-center text-gray-400 gap-2 overflow-hidden relative">
          {/* Giả lập bản đồ, thực tế có thể nhúng iframe Google Map */}

          <div className="my-4">
            {/* ⚠️ Đặt trong một container để quản lý kích thước */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.9196702571135!2d105.70379390293971!3d20.89381116314261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31344dd023e0b56b%3A0xea56c3300c07cbec!2sAgricultural%20Joint%20Stock%20Company%20Thang%20Long%20high-tech!5e0!3m2!1sen!2s!4v1764299584057!5m2!1sen!2s"
              width="400"
              height="300"
              // 1. Chuyển style thành object
              style={{ border: "0" }}
              // 2. Chuyển thuộc tính từ kebab-case sang camelCase
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <Icon icon="zi-location-solid" size={32} className="text-gray-300" />
          <span className="text-xs">Bản đồ vị trí cửa hàng</span>
        </div>

        <Button
          fullWidth
          className="mt-4"
          size="large"
          onClick={handleNavigateStandard}
        >
        // Chỉ đường đến shop
        </Button>
      </Box>
        </div>
    );
}


export default function StoreInfoPage() {
    // ⚠️ Bọc nội dung trong Suspense để xử lý loading atom
    return (
        <Suspense fallback={
            <div className="p-8 text-center text-gray-500">Đang tải cấu hình cửa hàng...</div>
        }>
            <StoreInfoContent />
        </Suspense>
    );
}