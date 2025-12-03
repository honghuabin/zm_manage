import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 房间列表 */
export const roomList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("room/index"), {
    data
  });
};

/** 修改房间 */
export const updateRoom = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("room/update"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** 改变房间状态 */
export const changeRoomStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("room/change-status"), {
    data
  });
};
