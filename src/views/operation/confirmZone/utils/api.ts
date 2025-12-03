import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 动态审核列表 */
export const confirmZoneList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("zone/confirm-list"), {
    data
  });
};

/** 动态审核通过 */
export const confirmZonePass = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("zone/pass"), {
    data
  });
};

/** 动态审核不通过 */
export const confirmZoneRefuse = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("zone/refuse"), {
    data
  });
};
