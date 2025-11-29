import { AboutIcon, CartIcon, HomeIcon, SaleTagIcon } from "./vectors";
import HorizontalDivider from "./horizontal-divider";
import { useAtomValue } from "jotai";
import { cartState, categoriesState } from "@/state";
import TransitionLink from "./transition-link";
import { useRouteHandle } from "@/hooks";
import Badge from "./badge";
import saleIcon from  "@/static/HOT-SALE.svg";


export default function Footer() {
  const [handle] = useRouteHandle();
  // console.log(idCategorySale);
  const NAV_ITEMS = [
    {
      name: "Trang chủ",
      path: "/",
      icon: HomeIcon,
    },
    {
      name: "Giới thiệu",
      path: "/intro",
      icon: AboutIcon,
    },
    {
      name: "SALE",
      path: "/category/1", // mặc định url này là trang sale
      icon: (props) => (
        <img
          src={saleIcon}
          alt="SALE"
          className={`w-full h-full ${props.active ? 'filter-primary' : 'filter-inactive'}`}
          // Zalo Mini App dùng filter CSS để thay đổi màu SVG
          // Bạn cần định nghĩa class 'filter-primary' và 'filter-inactive' trong CSS/Tailwind
        />
      ),
    },
    {
      name: "Giỏ hàng",
      path: "/cart",
      icon: (props) => {
        const cart = useAtomValue(cartState);

        return (
          <Badge value={cart.length}>
            <CartIcon {...props} />
          </Badge>
        );
      },
    },
  ];



  if (!handle?.noFooter) {
    return (
      <>
        <HorizontalDivider />
        <div
          className="w-full px-4 pt-2 grid pb-sb"
          style={{
            gridTemplateColumns: `repeat(${NAV_ITEMS.length}, 1fr)`,
          }}
        >
          {NAV_ITEMS.map((item) => {
            return (
              <TransitionLink
                to={item.path}
                key={item.path}
                className="flex flex-col items-center space-y-0.5 p-1 pb-0.5 cursor-pointer active:scale-105"
              >
                {({ isActive }) => (
                  <>
                    <div className={` ${item.name != "SALE" ? " w-6 h-6" : " w-10 h-10 animate-phone-shake"} flex justify-center items-center`}>
                      <item.icon active={isActive} />
                    </div>
                    <div
                      className={`text-2xs ${isActive ? ( item.name=="SALE"? "text-red-700":"text-primary" ): "" }`}
                    >
                      { item.name != "SALE" ? item.name : ""}
                    </div>
                  </>
                )}
              </TransitionLink>
            );
          })}
        </div>
      </>
    );
  }
}
