import HorizontalDivider from "@/components/horizontal-divider";
import { useAtomValue } from "jotai";
import { useNavigate, useParams } from "react-router-dom";
import { productState } from "@/state";
import { formatPrice } from "@/utils/format";
import ShareButton from "./share-buttont";
import RelatedProducts from "./related-products";
import { useAddToCart } from "@/hooks";
// 1. Chỉ import Button từ zmp-ui (BỎ Swiper, SwiperSlide ở đây)
import { Button } from "zmp-ui"; 
import { Autoplay, Pagination } from 'swiper/modules'; // 👈 Cần có

// 2. Import Swiper từ thư viện gốc 'swiper/react' để không bị lỗi đỏ
import { Swiper, SwiperSlide } from "swiper/react"; 
import "swiper/css"; // Import CSS bắt buộc

import Section from "@/components/section";
import { useState } from "react";

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = useAtomValue(productState(Number(id)))!;

  const navigate = useNavigate();
  const { addToCart } = useAddToCart(product);

  const [currentSlide, setCurrentSlide] = useState(1);

  // Logic hiển thị danh sách ảnh (Thêm mới)
  // Nếu sản phẩm có mảng 'images' thì dùng, nếu không thì dùng 1 ảnh 'image' gốc
  const displayImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image];
  // console.log("sanr phaamr ",product)

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="w-full p-4 pb-2 space-y-4 bg-section">
          
          {/* --- BẮT ĐẦU PHẦN SLIDER ẢNH --- */}
<div className="w-full aspect-square rounded-lg overflow-hidden relative">
    <Swiper 
        // ⚠️ FIX 1: THÊM MODULES VÀ PAGINATION PROP
        modules={[Autoplay, Pagination]} 
        loop={true}
        autoplay={{
            delay: 3000,
            disableOnInteraction: false,
        }}
        // Kích hoạt các chấm tròn chỉ báo
        pagination={{ 
            clickable: true,
            // Bạn có thể thêm class CSS riêng nếu cần style đặc biệt
        }}
        
        // ⚠️ FIX 2: CẬP NHẬT TRẠNG THÁI KHI SLIDE THAY ĐỔI
        onSlideChange={(swiper) => {
            // Swiper sử dụng index 0, và dùng realIndex khi loop=true
            setCurrentSlide(swiper.realIndex + 1); 
        }}
        
        className="h-full"
    >
        {displayImages.map((img, index) => (
            <SwiperSlide key={index}>
                <img
                    src={img}
                    alt={`${product.name} - ${index}`}
                    className="w-full h-full object-contain"
                    style={{
                        viewTransitionName: index === 0 ? `product-image-${product.id}` : undefined,
                    }}
                />
            </SwiperSlide>
        ))}
    </Swiper>
    
    {/* ⚠️ FIX 3: HIỂN THỊ SỐ TRANG ĐỘNG */}
    {displayImages.length > 1 && (
        <div className="absolute bottom-2 right-2 bg-black/50 text-white px-2 py-0.5 rounded-full text-xs z-10 pointer-events-none">
            {currentSlide}/{displayImages.length}
        </div>
    )}
</div>
{/* --- KẾT THÚC PHẦN SLIDER ẢNH --- */}

          {product.price == 0 ? (
            <div>
            <div className="text-xl font-bold text-red-600">
              {formatPrice(product.originalPrice)}
            </div>
            
            <div className="text-sm mt-1">{product.name}</div>
          </div>
          ) : (<div>
            <div className="text-xl font-bold text-red-600">
              {formatPrice(product.price)}
            </div>
            {product.originalPrice && (
              <div className="text-2xs space-x-0.5">
                <span className="text-subtitle line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="text-danger">
                  -
                  {100 -
                    Math.round((product.price * 100) / product.originalPrice)}
                  %
                </span>
              </div>
            )}
            <div className="text-sm mt-1">{product.name}</div>
          </div>
        )}
          {/* <div>
            <div className="text-xl font-bold text-red-600">
              {formatPrice(product.price)}
            </div>
            {product.originalPrice && (
              <div className="text-2xs space-x-0.5">
                <span className="text-subtitle line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="text-danger">
                  -
                  {100 -
                    Math.round((product.price * 100) / product.originalPrice)}
                  %
                </span>
              </div>
            )}
            <div className="text-sm mt-1">{product.name}</div>
          </div> */}
          {/* <ShareButton product={product} /> */}
        </div>
        {product.detail && (
          <>
            <div className="bg-background h-2 w-full"></div>
            <Section title="Mô tả sản phẩm">
              <div className="text-sm whitespace-pre-wrap text-subtitle p-4 pt-2">
                {product.detail}
              </div>
            </Section>
          </>
        )}
        <div className="bg-background h-2 w-full"></div>
        <Section title="Sản phẩm khác">
          <RelatedProducts currentProductId={product.id} />
        </Section>
      </div>

      <HorizontalDivider />
      <div className="flex-none grid grid-cols-2 gap-2 py-3 px-4 bg-section">
        <Button
          variant="tertiary"
          onClick={() => {
            addToCart(1, {
              toast: true,
            });
          }}
        >
          Thêm vào giỏ
        </Button>
        <Button
          onClick={() => {
            addToCart(1);
            navigate("/cart", {
              viewTransition: true,
            });
          }}
        >
          Mua ngay
        </Button>
      </div>
    </div>
  );
}