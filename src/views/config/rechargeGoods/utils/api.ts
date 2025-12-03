import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 充值商品 列表 */
export const getRechargeGoodsList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("recharge-goods/index"), {
    data
  });
};

/** 充值商品 新增 */
export const addRechargeGoods = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("recharge-goods/add"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** 充值商品 编辑 */
export const updateRechargeGoods = (data?: object) => {
  return http.request<Result>("put", baseUrlApi("recharge-goods/update"), {
    data
  });
};

/** 充值商品 删除 */
export const delRechargeGoods = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("recharge-goods/del"), {
    data
  });
};

/** 充值商品 改变状态 */
export const changeRechargeGoodsStatus = (data?: object) => {
  return http.request<Result>(
    "post",
    baseUrlApi("recharge-goods/changeStatus"),
    {
      data
    }
  );
};
