import Section from "@/components/section";
import { Box, Icon, Text } from "zmp-ui"; // Chỉ giữ lại các imports được sử dụng

export default function IntroStore() {

  return (
    <div className="p-4 space-y-4 flex flex-col"> {/* Tăng space-y cho khoảng cách giữa các khối */}

      {/* 1. Tiêu đề và Thông tin chính */}
      <div className="px-0">
        <Text.Title size="large" className="font-bold text-gray-800">
          GIỚI THIỆU
        </Text.Title>
        <Text size="small" className="text-gray-500 mt-1 leading-normal">
          Công ty Cổ phần Nông nghiệp Công nghệ Cao Thăng Long (thương hiệu SADU) là đơn vị tiên phong trong lĩnh vực nông nghiệp ứng dụng công nghệ
          cao và phát triển các sản phẩm từ dược liệu tại Việt Nam. Với trụ sở đặt tại Thôn Đoàn Kết, Xã  Đại Yên, Huyện Chương Mỹ, Thành phố Hà Nội,
          công ty đã xây dựng được hệ thống vùng trồng – chế biến – phân phối khép kín để đảm bảo nguồn nguyên liệu sạch, sản phẩm chất lượng cao.
        </Text>
      </div>

      <div className="h-2 bg-gray-50 w-full -mx-4" /> {/* Thêm -mx-4 để đường kẻ kéo dài ra sát cạnh */}

      {/* 2. Tầm nhìn Sứ mệnh */}
      <div className="px-0">
        <Text.Title size="large" className="font-bold text-gray-800">
          TẦM NHÌN SỨ MỆNH
        </Text.Title>

        {/* Sứ mệnh chính */}
        <p className="text-sm text-gray-600 mt-2">
          Mang đến nguồn thực phẩm **thuần tự nhiên – an toàn – giàu dinh dưỡng** để mỗi bữa ăn trong gia đình Việt trở nên tốt cho sức khỏe hơn, đơn giản và dễ thực hiện mỗi ngày.
        </p>

        {/* Danh sách các nguyên tắc cốt lõi */}
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 mt-3">
          <li className="font-medium text-black">
            <span className="text-gray-800">
              Không kháng sinh, chất tăng trọng, hay thức ăn công nghiệp độc hại.
            </span>
          </li>
          <li className="font-medium  text-black">
            <span className="text-gray-800">
              Truy xuất rõ ràng – minh bạch quy trình từ vùng trồng đến bàn ăn.
            </span>
          </li>
        </ul>
      </div>
     
    </div >
  );
}