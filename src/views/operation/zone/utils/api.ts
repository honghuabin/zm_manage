import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 动态列表 */
export const zoneList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("zone/index"), {
    data
  });
};

/** 动态删除 */
export const delZone = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("zone/del"), {
    data
  });
};
