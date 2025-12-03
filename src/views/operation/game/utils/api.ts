import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 游戏 列表 */
export const getGameList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("game/index"), {
    data
  });
};

/** 游戏 新增 */
export const addGame = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("game/add"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** 游戏 编辑 */
export const updateGame = (data?: object) => {
  return http.request<Result>("put", baseUrlApi("game/update"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** 游戏 删除 */
export const delGame = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("game/del"), { data });
};

/** 游戏 改变状态 */
export const changeGameStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("game/changeStatus"), {
    data
  });
};
