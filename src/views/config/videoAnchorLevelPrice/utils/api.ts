import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 视频主播价格等级列表 */
export const videoAnchorLevelPriceList = (data?: object) => {
  return http.request<ResultTable>(
    "post",
    baseUrlApi("anchor-video-call-price-level-config/index"),
    {
      data
    }
  );
};

/** 新增视频主播价格等级 */
export const addVideoAnchorLevelPrice = (data?: object) => {
  return http.request<Result>(
    "post",
    baseUrlApi("anchor-video-call-price-level-config/add"),
    {
      data
    }
  );
};

/** 编辑视频主播价格等级 */
export const updateVideoAnchorLevelPrice = (data?: object) => {
  return http.request<Result>(
    "post",
    baseUrlApi("anchor-video-call-price-level-config/update"),
    {
      data
    }
  );
};

/** 删除视频主播价格等级 */
export const delVideoAnchorLevelPrice = (data?: object) => {
  return http.request<Result>(
    "post",
    baseUrlApi("anchor-video-call-price-level-config/del"),
    {
      data
    }
  );
};
