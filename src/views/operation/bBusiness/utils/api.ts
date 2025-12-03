import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** B商列表 */
export const bBusinessList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("b-business/index"), {
    data
  });
};

/** 新增B商 */
export const addBBusiness = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("b-business/add"), {
    data
  });
};

/** 修改B商 */
export const updateBBusiness = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("b-business/update"), {
    data
  });
};

/** 删除B商 */
export const delBBusiness = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("b-business/del"), {
    data
  });
};

/** 变更B商中状态 */
export const changeStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("b-business/change-status"), {
    data
  });
};

/** 变更B商中状态 */
export const recharge = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("b-business/recharge"), {
    data
  });
};
