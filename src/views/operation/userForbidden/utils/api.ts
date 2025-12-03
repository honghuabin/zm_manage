import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 封禁用户列表 */
export const userForbiddenList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("user-forbidden/index"), {
    data
  });
};

/** 新增封禁用户 */
export const addUserForbidden = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("user-forbidden/add"), {
    data
  });
};

/** 解封用户 */
export const unForbiddenUser = (data?: object) => {
  return http.request<Result>(
    "post",
    baseUrlApi("user-forbidden/un-forbidden"),
    {
      data
    }
  );
};
