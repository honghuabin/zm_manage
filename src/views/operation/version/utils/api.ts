import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 版本列表 */
export const versionList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("version/index"), {
    data
  });
};

/** 添加版本 */
export const addVersion = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("version/add"), {
    data
  });
};

/** 修改版本 */
export const updateVersion = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("version/update"), {
    data
  });
};
