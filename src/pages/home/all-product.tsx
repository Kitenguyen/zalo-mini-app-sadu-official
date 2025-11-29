
import { useAtomValue } from 'jotai';
import { productsState } from '@/state';
import ProductGrid from '@/components/product-grid';
import { EmptyCategory } from '@/components/empty';


function ProductList() {
    // Lấy danh sách sản phẩm đã được lọc khuyến mãi
    const allProducts = useAtomValue(productsState);

    if (!allProducts.length) {
      // console.log("id của danh mục không tồn tại ");
      return <EmptyCategory />;
    }
    // console.log("sản phẩm theo của danh mục "+products);
    return <ProductGrid products={allProducts} className="pt-4" />;
  }

  export default function AllProducts() {
    const allProducts = useAtomValue(productsState);
    if (allProducts.length === 0) {
        return null; // Không hiển thị nếu không có sản phẩm nào
      }
    return (
        <div>
         {/* <h2 className="text-xl mt-4 ms-5 font-extrabold text-gray-900 pb-2 mb-4 border-b-2 border-danger inline-block">
  Khuyến Mãi Hot 🔥
</h2> */}
          <ProductGrid products={allProducts} />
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