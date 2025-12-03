import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 拉黑列表 */
export const blackList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("room/black-list"), {
    data
  });
};

/** 取消拉黑 */
export const cancelBlack = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("room/cancel-black"), {
    data
  });
};
