import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 规则列表 */
export const settlementPolicyList = (data?: object) => {
  return http.request<ResultTable>(
    "post",
    baseUrlApi("settlement-policy/index"),
    {
      data
    }
  );
};

/** 新增规则 */
export const addSettlementPolicy = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("settlement-policy/add"), {
    data
  });
};

/** 修改规则 */
export const updateSettlementPolicy = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("settlement-policy/update"), {
    data
  });
};

/** 删除规则 */
export const delSettlementPolicy = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("settlement-policy/del"), {
    data
  });
};
