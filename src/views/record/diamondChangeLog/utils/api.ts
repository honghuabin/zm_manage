import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { ResultTable } from "@/api/utils";

/** 钻石扣减增加列表 */
export const index = (data?: object) => {
  return http.request<ResultTable>(
    "post",
    baseUrlApi("log/diamond-change-log"),
    {
      data
    }
  );
};
