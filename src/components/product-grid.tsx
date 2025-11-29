import { Product } from "@/types";
import ProductItem from "./product-item";
import { HTMLAttributes } from "react";

export interface ProductGridProps extends HTMLAttributes<HTMLDivElement> {
  products: Product[];
  replace?: boolean;
}

export default function ProductGrid({
  products,
  className,
  replace,
  ...props
}: ProductGridProps) {
  return (
    <div
      // ⚠️ Điều chỉnh: Đảm bảo grid chiếm hết chiều rộng (w-full)
      // và căn chỉnh lề nội bộ nếu cần.
      className={"w-full grid grid-cols-2 px-4 pt-2 pb-8 gap-4 ".concat(
        className ?? ""
      )}
      {...props}
    >
      {products.map((product) => (
        // Component ProductItem đã được sửa để ảnh lấp đầy khung hình vuông
        <ProductItem key={product.id} product={product} replace={replace} />
      ))}
    </div>
  );
}