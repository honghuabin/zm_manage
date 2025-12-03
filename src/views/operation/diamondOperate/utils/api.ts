import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 钻石扣减增加列表 */
export const diamondOperateList = (data?: object) => {
  return http.request<ResultTable>(
    "post",
    baseUrlApi("user-diamond-operate/index"),
    {
      data
    }
  );
};

/** 添加钻石扣减增加记录 */
export const addDiamondOperate = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("user-diamond-operate/add"), {
    data
  });
};
