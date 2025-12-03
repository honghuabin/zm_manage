import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { ResultTable } from "@/api/utils";

/** coins扣减增加列表 */
export const index = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("log/coins-change-log"), {
    data
  });
};
