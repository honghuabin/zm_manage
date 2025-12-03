import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 用户列表 */
export const userList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("user/index"), {
    data
  });
};

/** 修改用户 */
export const updateUser = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("user/update"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** 更改用户状态 */
export const changeStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("user/change-status"), {
    data
  });
};

/** 更改用户在线状态 */
export const changeOnlineStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("user/change-online-status"), {
    data
  });
};

/** 赠送物品 */
export const sendProp = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("user/send-prop"), {
    data
  });
};
