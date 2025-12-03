import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result } from "@/api/utils";
import type { GetResult } from "./types";

/** 声网 获取配置 */
export const getAgora = () => {
  return http.request<GetResult>("post", baseUrlApi("config/get-agora-config"));
};

/** 声网 保存配置 */
export const saveAgora = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("config/set-agora-config"), {
    data
  });
};
