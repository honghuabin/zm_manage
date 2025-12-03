import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result } from "@/api/utils";
import type { GetResult } from "./types";

/** aws s3 获取配置 */
export const getAliOss = () => {
  return http.request<GetResult>(
    "post",
    baseUrlApi("config/get-aws-s3-config")
  );
};

/** aws s3 保存配置 */
export const saveAliOss = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("config/set-aws-s3-config"), {
    data
  });
};
