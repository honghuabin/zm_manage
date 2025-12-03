import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 超级管理员列表 */
export const superUserList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("super-user/index"), {
    data
  });
};

/** 新增超级管理员 */
export const addSuperUser = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("super-user/add"), {
    data
  });
};

/** 修改超级管理员 */
export const updateSuperUser = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("super-user/update"), {
    data
  });
};

/** 删除超级管理员 */
export const delSuperUser = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("super-user/del"), {
    data
  });
};

/** 改变超级管理员状态 */
export const changeSuperUserStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("super-user/change-status"), {
    data
  });
};
