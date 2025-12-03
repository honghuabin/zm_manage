import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** Goods 列表 */
export const getGoodsList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("goods/index"), {
    data
  });
};

/** 商品 新增 */
export const addGoods = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("goods/add"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** 商品 编辑 */
export const updateGoods = (data?: object) => {
  return http.request<Result>("put", baseUrlApi("goods/update"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** 商品 删除 */
export const delGoods = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("goods/del"), { data });
};

/** 商品 改变状态 */
export const changeGoodsStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("goods/change-status"), {
    data
  });
};
