import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** VIP商品 列表 */
export const getVipGoodsList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("vip-goods/index"), {
    data
  });
};

/** VIP商品 新增 */
export const addVipGoods = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("vip-goods/add"), {
    data
  });
};

/** VIP商品 编辑 */
export const updateVipGoods = (data?: object) => {
  return http.request<Result>("put", baseUrlApi("vip-goods/update"), {
    data
  });
};

/** VIP商品 删除 */
export const delVipGoods = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("vip-goods/del"), {
    data
  });
};

/** VIP商品 改变状态 */
export const changeVipGoodsStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("vip-goods/change-status"), {
    data
  });
};
