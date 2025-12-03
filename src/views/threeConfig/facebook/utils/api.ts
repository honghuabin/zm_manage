import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result } from "@/api/utils";
import type { GetResult } from "./types";

/** Facebook 获取配置 */
export const getFacebookConfig = () => {
  return http.request<GetResult>(
    "post",
    baseUrlApi("config/get-facebook-config")
  );
};

/** Facebook 保存配置 */
export const saveFacebookConfig = (data?: object) => {
  return http.request<Result>(
    "post",
    baseUrlApi("config/set-facebook-config"),
    {
      data
    }
  );
};
