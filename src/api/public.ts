import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";

type Result = {
  message: string;
  success: boolean;
  data?: Array<any>;
};

type ResultTable = {
  success: boolean;
  data?: Array<any>;
};

/** 上传图片 */
export const uploadPic = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("upload/pic"), { data });
};

/** 搜索用户 */
export const getUser = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("user/get-user"), {
    data
  });
};

/** 获取代理 */
export const getAgents = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("agent/get-agents"), {
    data
  });
};

/** 获取BD */
export const getBDs = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("bd/get-bds"), {
    data
  });
};

/** 获取admin*/
export const getAdmins = (data?: object) => {
  return http.request<ResultTable>(
    "post",
    baseUrlApi("super-user/get-admins"),
    {
      data
    }
  );
};
