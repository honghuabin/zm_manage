import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result } from "@/api/utils";
import type { GetResult } from "./types";

/** 环信 获取配置 */
export const getHuanxin = () => {
  return http.request<GetResult>(
    "post",
    baseUrlApi("config/get-huanxin-config")
  );
};

/** 环信 保存配置 */
export const saveHuanxin = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("config/set-huanxin-config"), {
    data
  });
};
