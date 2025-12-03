import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 禁言列表 */
export const mutedList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("room/muted-list"), {
    data
  });
};

/** 解除禁言 */
export const cancelMuted = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("room/cancel-muted"), {
    data
  });
};
