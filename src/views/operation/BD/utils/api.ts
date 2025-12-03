import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** BD列表 */
export const BDList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("bd/index"), {
    data
  });
};

/** 新增BD */
export const addBD = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("bd/add"), {
    data
  });
};

/** 修改BD */
export const updateBD = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("bd/update"), {
    data
  });
};

/** 删除BD */
export const delBD = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("bd/del"), {
    data
  });
};

/** 改变BD状态 */
export const changeBDStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("bd/change-status"), {
    data
  });
};
