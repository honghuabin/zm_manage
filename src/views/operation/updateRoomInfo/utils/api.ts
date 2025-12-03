import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 房间资料审核列表 */
export const updateRoomList = (data?: object) => {
  return http.request<ResultTable>(
    "post",
    baseUrlApi("update-room-info/index"),
    {
      data
    }
  );
};

/** 房间资料审核通过 */
export const updateRoomInfoPass = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("update-room-info/pass"), {
    data
  });
};

/** 房间资料审核不通过 */
export const updateRoomInfoRefuse = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("update-room-info/refuse"), {
    data
  });
};
