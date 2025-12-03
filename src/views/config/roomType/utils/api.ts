import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";
import type { RoomTypeResponse } from "@/views/config/roomType/utils/types";

/** 房间类型列表 */
export const roomTypeList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("room-type/index"), {
    data
  });
};

/** 新增房间类型 */
export const addRoomType = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("room-type/add"), {
    data
  });
};

/** 编辑房间类型 */
export const updateRoomType = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("room-type/update"), {
    data
  });
};

/** 变更房间类型状态 */
export const changeRoomTypeStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("room-type/change-status"), {
    data
  });
};

/** 获取房间类型 - 别的地方是利用 */
export const getRoomTypes = (data?: object) => {
  return http.request<RoomTypeResponse>("post", baseUrlApi("room-type/data"), {
    data
  });
};
