import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 代理申请变更账户列表 */
export const applyList = (data?: object) => {
  return http.request<ResultTable>(
    "post",
    baseUrlApi("agent-change-account/index"),
    {
      data
    }
  );
};

/** 通过申请 */
export const passApply = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("agent-change-account/pass"), {
    data
  });
};

/** 拒绝申请 */
export const refuseApply = (data?: object) => {
  return http.request<Result>(
    "post",
    baseUrlApi("agent-change-account/refuse"),
    {
      data
    }
  );
};
