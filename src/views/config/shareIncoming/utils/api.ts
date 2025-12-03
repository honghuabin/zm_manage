import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result } from "@/api/utils";
import type { GetResult } from "./types";

/** 分享收益 获取配置 */
export const getShareIncome = () => {
  return http.request<GetResult>("post", baseUrlApi("config/get-share-income"));
};

/** 分享收益 保存配置 */
export const saveShareIncome = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("config/save-share-income"), {
    data
  });
};
