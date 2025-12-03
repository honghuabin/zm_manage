import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result } from "@/api/utils";
import type { createRoomConfigResult, roomConfigResult } from "./types";

/** 房间 获取配置 */
export const getCreateRoomConfig = () => {
  return http.request<createRoomConfigResult>(
    "post",
    baseUrlApi("config/get-create-room-config")
  );
};

/** 房间 保存配置 */
export const saveCreateRoomConfig = (data?: object) => {
  return http.request<Result>(
    "post",
    baseUrlApi("config/set-create-room-config"),
    {
      data
    }
  );
};

/** 房间 获取配置 */
export const getRoomConfig = () => {
  return http.request<roomConfigResult>(
    "post",
    baseUrlApi("config/get-room-config")
  );
};

/** 房间 保存配置 */
export const saveRoomConfig = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("config/set-room-config"), {
    data
  });
};
