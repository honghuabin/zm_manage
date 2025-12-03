import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { ResultTable } from "@/api/utils";

/** 充值订单列白鸥 */
export const rechargeOrderList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("recharge-order/index"), {
    data
  });
};
