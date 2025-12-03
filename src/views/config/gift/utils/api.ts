import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 礼物 列表 */
export const getGiftList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("gift/index"), {
    data
  });
};

/** 礼物 新增 */
export const addGift = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("gift/add"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** 礼物 编辑 */
export const updateGift = (data?: object) => {
  return http.request<Result>("put", baseUrlApi("gift/update"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** 礼物 删除 */
export const delGift = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("gift/del"), { data });
};

/** 礼物 改变状态 */
export const changeGiftStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("gift/changeStatus"), {
    data
  });
};
