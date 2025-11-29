import Carousel from "@/components/carousel";
import { useAtomValue } from "jotai";
import { bannersState } from "@/state";
import TransitionLink from "@/components/transition-link";

export default function Banners() {
  const banners = useAtomValue(bannersState);
  // console.log("banners  ", banners);
  // ⚠️ Xử lý trường hợp banners chưa kịp tải (nếu dùng Suspense)
  if (banners.length === 0) {
    return null; // Không render gì cả hoặc có thể thêm loading skeleton
  }

  return (
    <Carousel
      slides={banners.map((banner, index) => (
        // ⚠️ SỬA: Phải truy cập thuộc tính .image của đối tượng banner
        <div>
          {/* <img key={index} className="w-full rounded" src={banner.image} /> */}

          <TransitionLink
            key={index}
            to={`/category/${banner.link}`} // Lấy đường dẫn (ví dụ: /category/4)
            className="block w-full"
          >
            <img key={index} className="w-full rounded" src={banner.image} />
          </TransitionLink>
        </div>
      ))}
    // Cấu hình Carousel: Tự động chạy, có nút điều hướng
    />
  );
}
