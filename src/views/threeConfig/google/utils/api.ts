import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result } from "@/api/utils";
import type { GetResult } from "./types";

/** google 获取配置 */
export const getGoogleConfig = () => {
  return http.request<GetResult>(
    "post",
    baseUrlApi("config/get-google-config")
  );
};

/** google 保存配置 */
export const saveGoogleConfig = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("config/set-google-config"), {
    data
  });
};
