// Ví dụ: src/pages/home/flash-sale-section.tsx (hoặc component bất kỳ)

import React, { Suspense } from 'react';
import { useAtomValue } from 'jotai';
import { flashSaleProductsState } from '@/state';
import ProductGrid from '@/components/product-grid';
import { EmptyCategory } from '@/components/empty';
import CategorySlider from '@/components/category-slider';
import HorizontalDivider from '@/components/horizontal-divider';
import { ProductGridSkeleton } from '../search';


function ProductList() {
    // Lấy danh sách sản phẩm đã được lọc khuyến mãi
    const flashSaleProducts = useAtomValue(flashSaleProductsState);

    if (!flashSaleProducts.length) {
      // console.log("id của danh mục không tồn tại ");
      return <EmptyCategory />;
    }
    console.log("sản phẩm theo của danh mục "+ flashSaleProducts);
    return <ProductGrid products={flashSaleProducts} className="pt-4" />;
  }

  export default function FlashSaleProducts() {
    const flashSaleProducts = useAtomValue(flashSaleProductsState);
    if (flashSaleProducts.length === 0) {
        return null; // Không hiển thị nếu không có sản phẩm nào
      }
    return (
        <div>
         {/* <h2 className="text-xl mt-4 ms-5 font-extrabold text-gray-900 pb-2 mb-4 border-b-2 border-danger inline-block">
  Khuyến Mãi Hot 🔥
</h2> */}
          <ProductGrid products={flashSaleProducts} />
        </div>
      );
    // return (
    //   <div className="h-full flex flex-col bg-section">
    //     <h2>Khuyến Mãi Hot 🔥</h2>
    //     <CategorySlider />
    //     <HorizontalDivider />
    //     <div className="flex-1 overflow-y-auto">
    //       <Suspense fallback={<ProductGridSkeleton className="pt-4" />}>
    //         <ProductList />
    //       </Suspense>
    //     </div>
    //   </div>
    // );
  }