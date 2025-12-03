import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";
import type { PhoneList } from "@/views/operation/anchor/utils/types";

/** 主播列表 */
export const anchorList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("anchor/index"), {
    data
  });
};

/** 修改主播*/
export const updateAnchor = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("anchor/update"), {
    data
  });
};

/** 改变主播状态 */
export const changeAnchorStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("anchor/change-status"), {
    data
  });
};

/** 封禁主播 */
export const forbiddenAnchor = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("anchor/forbidden"), {
    data
  });
};

/** 解封主播 */
export const unForbiddenAnchor = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("anchor/un-forbidden"), {
    data
  });
};

/** 获取主播等级配置 */
export const getAnchorLevel = (data?: object) => {
  return http.request<Result>(
    "post",
    baseUrlApi("anchor-video-call-price-level-config/get-level"),
    {
      data
    }
  );
};

/** 获取用户相册 */
export const getPhotos = (data?: object) => {
  return http.request<PhoneList>("post", baseUrlApi("anchor/get-photos"), {
    data
  });
};

/** 删除用户相册 */
export const delPhoto = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("anchor/del-photos"), {
    data
  });
};

/** 上传图片 */
export const uploadImage = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("anchor/upload-photos"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};
