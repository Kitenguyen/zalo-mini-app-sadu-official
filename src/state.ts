import { atom } from "jotai";
// Bạn cần cài thư viện này để dùng atomFamily
import {
  atomFamily,
  atomWithRefresh,
  atomWithStorage,
  loadable,
  unwrap
} from "jotai/utils";
import {
  Cart,
  Category,
  Delivery,
  Location,
  Order,
  OrderStatus,
  Product,
  ShippingAddress,
  Station,
  UserInfo,
} from "@/types";
import { requestWithFallback } from "@/utils/request";
import {
  getLocation,
  getPhoneNumber,
  getSetting,
  getUserInfo,
} from "zmp-sdk/apis";
import toast from "react-hot-toast";
import { calculateDistance } from "./utils/location";
import { formatDistant } from "./utils/format";
import CONFIG from "./config";
// import Category from "./pages/home/category";

const FREE_SHIPPING_THRESHOLD = 250000; // Ngưỡng miễn phí ship (250k)
const STANDARD_SHIPPING_FEE = 30000;     // Phí ship cố định (30k)

export const userInfoKeyState = atom(0);

export const userInfoState = atom<Promise<UserInfo>>(async (get) => {
  get(userInfoKeyState);

  // Nếu người dùng đã chỉnh sửa thông tin tài khoản trước đó, sử dụng thông tin đã lưu trữ
  const savedUserInfo = localStorage.getItem(CONFIG.STORAGE_KEYS.USER_INFO);
  // Phía tích hợp có thể thay đổi logic này thành fetch từ server
  // const savedUserInfo = await fetchUserInfo({ token: await getAccessToken() });
  if (savedUserInfo) {
    return JSON.parse(savedUserInfo);
  }

  const {
    authSetting: {
      "scope.userInfo": grantedUserInfo,
      "scope.userPhonenumber": grantedPhoneNumber,
    },
  } = await getSetting({});
  const isDev = !window.ZJSBridge;
  if (grantedUserInfo || isDev) {
    // Người dùng cho phép truy cập tên và ảnh đại diện
    const { userInfo } = await getUserInfo({});
    const phone =
      grantedPhoneNumber || isDev // Người dùng cho phép truy cập số điện thoại
        ? await get(phoneState)
        : "";
    return {
      id: userInfo.id,
      name: userInfo.name,
      avatar: userInfo.avatar,
      phone,
      email: "",
      address: "",
    };
  }
});

export const loadableUserInfoState = loadable(userInfoState);

// src/state.ts (Cập nhật phoneState)

export const phoneState = atom(async () => {
  let phone = "";
  try {
    const { token } = await getPhoneNumber({});

    // Gửi token đến Apps Script bằng POST
    const response = await fetch(GOOGLE_SHEET_API, {
      method: "POST",
      // Dùng text/plain để Apps Script đọc JSON dễ dàng hơn
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ phoneToken: token }),
    });

    const result = await response.json();

    if (result.phoneNumber) {
      phone = result.phoneNumber; // Nhận số điện thoại đã giải mã từ Backend (GAS)
    } else {
      console.error("Lỗi giải mã từ GAS:", result.error, result.details);
    }

  } catch (error) {
    console.warn("Lỗi mạng hoặc API Zalo:", error);
  }
  return phone;
});
export const appliedVoucherState = atom<any>(null); // Bạn có thể định nghĩa atom này trong src/state.ts
export const voucherDiscountState = atom(0);

// export const phoneState = atom(async () => {
//   let phone = "";
//   try {
//     const { token } = await getPhoneNumber({});
//     // Phía tích hợp làm theo hướng dẫn tại https://mini.zalo.me/documents/api/getPhoneNumber/ để chuyển đổi token thành số điện thoại người dùng ở server.
//     // phone = await decodeToken(token);

//     // Các bước bên dưới để demo chức năng, phía tích hợp có thể bỏ đi sau.
//     toast(
//       "Đã lấy được token chứa số điện thoại người dùng. Phía tích hợp cần decode token này ở server. Giả lập số điện thoại 0912345678...",
//       {
//         icon: "ℹ",
//         duration: 10000,
//       }
//     );
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     phone = "0912345678";
//     // End demo
//   } catch (error) {
//     console.warn(error);
//   }
//   return phone;
// });

// export const bannersState = atom(() =>
//   requestWithFallback<string[]>("/banners", [])
// );

export const tabsState = atom(["Tất cả", "Nam", "Nữ", "Trẻ em"]);

export const selectedTabIndexState = atom(0);

// export const categoriesState = atom(() =>
//   requestWithFallback<Category[]>("/categories", [])
// );


// 1. Dán Link Script Google của bạn vào đây
const GOOGLE_SHEET_API = "https://script.google.com/macros/s/AKfycbxtB7Y7i3TV3jvDDw8buKzXUHembF5Kk8z727hmnffo4sUqDOd9_FoqNN80YvfDVvWo/exec";

// setting
export const settingsState = atom(async () => {
  try {
    const response = await fetch(`${GOOGLE_SHEET_API}?type=settings`);
    const data = await response.json();
    
    // Chuyển mảng {Key: '...', Value: '...'} thành đối tượng {Key: Value}
    const settings = data.reduce((acc, item) => {
      acc[item.Key] = item.Value;
      return acc;
    }, {});
    
    // console.log("seting ddax chuyen doi : ",settings);
    return {
      logoUrl: settings.logoUrl || "placeholder_logo.png",
      coverImageUrl: settings.mainBannerUrl || "placeholder_cover.png",
      // Bạn có thể thêm các settings khác ở đây
    };
  } catch (error) {
    console.error("Error fetching settings:", error);
    return { logoUrl: "error.png", coverImageUrl: "error.png" }; // Fallback
  }
});
// voucher
export const vouchersState = atom(async () => {
  try {
    // Gọi API với tham số type=vouchers
    const res = await fetch(`${GOOGLE_SHEET_API}?type=vouchers`);
    const data = await res.json();

    // Map dữ liệu: Lấy các trường cần thiết từ sheet
    return data.map((item: any) => ({
      code: String(item.Code),
      discountValue: Number(item.DiscountValue),
      minOrder: Number(item.MinOrder),
      // Tên/Mô tả Voucher (Nếu bạn không có cột Description, dùng Code)
      description: String(item.Description || `Giảm ${item.DiscountValue.toLocaleString('vi-VN')} VNĐ`),
    }));

  } catch (error) {
    console.error("Lỗi tải vouchers:", error);
    return [];
  }
});

// banners
export const bannersState = atom(async () => {
  try {
    // Gọi API với tham số type=banners
    const res = await fetch(`${GOOGLE_SHEET_API}?type=banners`);
    const data = await res.json();

    // Map dữ liệu: Banners được trả về dưới dạng mảng các đối tượng {id, image, link}
    return data.map((item: any) => ({
      id: String(item.id),
      image: String(item.image),
      link: String(item.link || "")
    }));

  } catch (error) {
    console.log("Lỗi tải banners:", error);
    // Trả về mảng rỗng nếu có lỗi
    return [];
  }
});

// --- ATOM CATEGORIES (Giữ nguyên logic lấy danh mục) ---
export const categoriesState = atom(async () => {
  try {
    const res = await fetch(`${GOOGLE_SHEET_API}?type=categories`);
    const data = await res.json();


    // Format dữ liệu cho chuẩn
    return data.map((item: any) => ({
      id: Number(item.id),
      name: String(item.name),
      image: String(item.image)
    }));
  } catch (error) {
    console.log("Lỗi tải categories:", error);
    return [];
  }
});

// --- ATOM PRODUCTS (Sửa dựa trên code cũ của bạn) ---
export const productsState = atom(async (get) => {
  // 1. Tận dụng lại atom categories (Logic cũ của bạn rất hay, giữ lại)
  // Nó sẽ đợi categories tải xong mới chạy tiếp, đỡ phải gọi API 2 lần
  const categories = await get(categoriesState);
  // ⚠️ DEBUGGING: Kiểm tra xem Categories đã tải về chưa. Nếu Categories = [] thì lỗi chắc chắn xảy ra.
  // console.log("Categories loaded for products:", categories.length);

  try {
    // 2. Thay requestWithFallback bằng fetch Google Sheet
    const response = await fetch(`${GOOGLE_SHEET_API}?type=products`);
    const rawProducts = await response.json();
    // ⚠️ DEBUGGING: Kiểm tra xem raw products có dữ liệu không
    // console.log("Raw products count:", rawProducts.length);
    // 3. Map dữ liệu (Logic ghép categoryId thành Object category)
    return rawProducts.map((product: any) => {

      // Tìm object category tương ứng trong danh sách đã lấy ở bước 1
      const foundCategory = categories.find(
        (cat) => cat.id === Number(product.categoryId)
      );

      // Xử lý mảng ảnh phụ (images) từ chuỗi "link1,link2"
      let listImages: string[] = [];
      if (product.images && typeof product.images === 'string') {
        listImages = product.images.split('|||').map((s: string) => s.trim());
      }

      // Trả về object Product hoàn chỉnh
      return {
        id: Number(product.id),
        name: String(product.name),
        price: Number(product.price),
        originalPrice: product.originalPrice ? Number(product.originalPrice) : 0,
        image: String(product.image),     // Ảnh chính
        images: listImages,               // Ảnh phụ (đã convert sang mảng)
        detail: String(product.detail || ""),

        // Dấu chấm than (!) trong code cũ là ép kiểu "chắc chắn có".
        // Nhưng với Google Sheet nên cẩn thận, ta dùng fallback "||" để tránh crash app
        category: foundCategory || { id: 0, name: "Khác", image: "" },

      };
    });

  } catch (error) {
    console.error("Lỗi tải products:", error);
    return [];
  }
});

// Định nghĩa Atom Selector mới để lọc sản phẩm có khuyến mãi
export const flashSaleProductsState = atom(async (get) => {
  // 1. Lấy toàn bộ danh sách sản phẩm đã được tải
  const allProducts = await get(productsState);

  // 2. Lọc danh sách: Chỉ lấy những sản phẩm có giá gốc (price) lớn hơn 0
  return allProducts.filter(product => product.price > 0);
});

// export const productsState = atom(async (get) => {
//   const categories = await get(categoriesState);
//   const products = await requestWithFallback<
//     (Product & { categoryId: number })[]
//   >("/products", []);
//   return products.map((product) => ({
//     ...product,
//     category: categories.find(
//       (category) => category.id === product.categoryId
//     )!,
//   }));
// });

export const categoriesStateUpwrapped = unwrap(
  categoriesState,
  (prev) => prev ?? []
);

// Định nghĩa Selector lọc sản phẩm theo ID
// SỬA: Đảm bảo đoạn này là phiên bản đã fix lỗi sai tên trường và ép kiểu
export const productsByCategoryState = atomFamily((id: String) =>
  atom(async (get) => {
    const products = await get(productsState);

    const targetId = Number(id);

    if (targetId === 0 || isNaN(targetId)) {
      return products;
    }

    // Lọc theo trường category.id (đã được fix)
    return products.filter((product) => product.category.id === targetId);
  })
);

// export const flashSaleProductsState = atom((get) => get(productsState));

export const recommendedProductsState = atom((get) => get(productsState));

export const productState = atomFamily((id: number) =>
  atom(async (get) => {
    const products = await get(productsState);
    return products.find((product) => product.id === id);
  })
);

export const cartState = atom<Cart>([]);

export const selectedCartItemIdsState = atom<number[]>([]);

// src/state.ts

export const cartTotalState = atom((get) => {
  const items = get(cartState);
  // 1. TÍNH SUBTOTAL (FIX: Áp dụng logic Fallback Price)
  const subtotal = items.reduce(
    (total, item) => {
        // Logic Fallback: 
        // 1. Ưu tiên giá hiện tại (price).
        // 2. Nếu price không hợp lệ (0, null, undefined), dùng originalPrice.
        // 3. Nếu cả hai đều không hợp lệ, dùng 0.
        const sellingPrice = (item.product.price > 0 && item.product.price) 
                             || item.product.originalPrice 
                             || 0;
                             
        return total + sellingPrice * item.quantity;
    },
    0
);

  const shippingFee = (subtotal < FREE_SHIPPING_THRESHOLD) ? STANDARD_SHIPPING_FEE : 0;

  // ⚠️ LẤY VÀ ÁP DỤNG GIÁ TRỊ GIẢM GIÁ
  const voucherDiscount = get(voucherDiscountState);

  return {
    totalItems: items.length,
    subtotal: subtotal,
    shippingFee: shippingFee,
    voucherDiscount: voucherDiscount, // Trả về giá trị giảm giá

    // Tổng cuối cùng = Subtotal + Ship - Discount
    totalAmount: subtotal + shippingFee - voucherDiscount,
  };
});
export const keywordState = atom("");

export const searchResultState = atom(async (get) => {
  const keyword = get(keywordState);
  const products = await get(productsState);
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return products.filter((product) =>
    product.name.toLowerCase().includes(keyword.toLowerCase())
  );
});

// export const productsByCategoryState = atomFamily((id: String) =>
//   atom(async (get) => {
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     const products = await get(productsState);
//     return products.filter((product) => String(product.categoryId) === id);
//   })
// );

export const storeState = atom(async () => {
  // let location: Location | undefined;
  // try {
  //   const { token } = await getLocation({});
  //   // Phía tích hợp làm theo hướng dẫn tại https://mini.zalo.me/documents/api/getLocation/ để chuyển đổi token thành thông tin vị trí người dùng ở server.
  //   // location = await decodeToken(token);

  //   // Các bước bên dưới để demo chức năng, phía tích hợp có thể bỏ đi sau.
  //   toast(
  //     "Đã lấy được token chứa thông tin vị trí người dùng. Phía tích hợp cần decode token này ở server. Giả lập vị trí tại VNG Campus...",
  //     {
  //       icon: "ℹ",
  //       duration: 10000,
  //     }
  //   );
  //   await new Promise((resolve) => setTimeout(resolve, 1000));
  //   location = {
  //     lat: 10.773756,
  //     lng: 106.689247,
  //   };
  //   // End demo
  // } catch (error) {
  //   console.warn(error);
  // }

  // const stations = await requestWithFallback<Station[]>("/stations", []);
  // const stationsWithDistance = stations.map((station) => ({
  //   ...station,
  //   distance: location
  //     ? formatDistant(
  //         calculateDistance(
  //           location.lat,
  //           location.lng,
  //           station.location.lat,
  //           station.location.lng
  //         )
  //       )
  //     : undefined,
  // }));

  // return stationsWithDistance;
});

export const selectedStationIndexState = atom(0);

// export const selectedStationState = atom(async (get) => {
//   const index = get(selectedStationIndexState);
//   const stations = await get(stationsState);
//   return stations[index];
// });

export const shippingAddressState = atomWithStorage<
  ShippingAddress | undefined
>(CONFIG.STORAGE_KEYS.SHIPPING_ADDRESS, undefined);

export const ordersState = atomFamily((status: OrderStatus) =>
  atomWithRefresh(async () => {
    // Phía tích hợp thay đổi logic filter server-side nếu cần:
    // const serverSideFilteredData = await requestWithFallback<Order[]>(`/orders?status=${status}`, []);
    const allMockOrders = await requestWithFallback<Order[]>("/orders", []);
    const clientSideFilteredData = allMockOrders.filter(
      (order) => order.status === status
    );
    return clientSideFilteredData;
  })
);

export const deliveryModeState = atomWithStorage<Delivery["type"]>(
  CONFIG.STORAGE_KEYS.DELIVERY,
  "shipping"
);


/// 1. Định nghĩa kiểu dữ liệu
export interface RequestInfo {
  name: string;
  phone: string;
  address: string;
  note?: string;
}

// 2. State lưu thông tin người nhận
export const requestInfoState = atom<RequestInfo>({
  // Jotai không cần 'key'
  name: "",
  phone: "",
  address: "",
  note: "",
});
// 3. State lưu phương thức thanh toán
export type PaymentMethod = "cod" | "banking";

export const paymentMethodState = atom<PaymentMethod>("cod");