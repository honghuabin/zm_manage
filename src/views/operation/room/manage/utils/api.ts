import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 管理列表 */
export const manageList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("room/manage-list"), {
    data
  });
};

/** 取消管理 */
export const cancelManage = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("room/cancel-manage"), {
    data
  });
};
