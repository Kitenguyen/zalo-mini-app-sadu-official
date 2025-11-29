import { categoriesState } from "@/state";
import { useAtomValue } from "jotai";
import { useParams } from "react-router-dom";
import TransitionLink from "./transition-link";

export default function CategorySlider() {
  const { id } = useParams();
  const categories = useAtomValue(categoriesState);
  const saleId = categories.find(c => c.name === "SALE")?.id || '0';
  return (
    // ⚠️ LƯU Ý: Phải đảm bảo biến saleId chứa ID thực tế của danh mục SALE (ví dụ: 4)
    // Nếu bạn chưa có saleId, bạn cần định nghĩa nó ở component cha (CategorySlider)
    // Ví dụ: const saleId = categories.find(c => c.name === "SALE")?.id || '0';
    

    <div className="px-3 py-2 overflow-x-auto flex space-x-2">
      {categories.map((category) => {
        // 1. Tạm xác định ID đích (đã là number, nên an toàn hơn)
        const targetRouteId = category.id === 0 ? saleId : category.id;

        // 2. Chuyển ID sang String để kiểm tra active state (thường là string từ useParams)
        const isActive = String(category.id) === id;

        return (
          <TransitionLink
            // SỬA CÚ PHÁP: Biểu thức ternary phải trả về GIÁ TRỊ của prop 'to'
            to={`/category/${targetRouteId}`}
            key={category.id}
            className={`h-8 flex-none rounded-full p-1 pr-2 flex items-center space-x-1 border border-black/15 ${isActive ? "bg-primary text-primaryForeground" : "bg-section"
              }`}
          >
            <img
              src={category.image}
              className="w-6 h-6 rounded-full bg-skeleton"
              alt={category.name}
            />
            <p className="text-xs whitespace-nowrap">{category.name}</p>
          </TransitionLink>
        );
      })}
    </div>
  );
}
