import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";

type Result = {
  message: string;
  success: boolean;
  data?: Array<any>;
};

type ResultTable = {
  success: boolean;
  data?: {
    /** 列表数据 */
    list: Array<any>;
    /** 总条目数 */
    total?: number;
    /** 每页显示条目个数 */
    pageSize?: number;
    /** 当前页数 */
    currentPage?: number;
  };
};

/** banner 列表 */
export const getBannerList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("banner/index"), {
    data
  });
};

/** banner 新增 */
export const addBanner = (data?: object) => {
  // return http.request<Result>("post", baseUrlApi("banner/add"), { data });
  return http.request<Result>("post", baseUrlApi("banner/add"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** banner 编辑 */
export const updateBanner = (data?: object) => {
  // return http.request<Result>("post", baseUrlApi("banner/update"), { data });
  return http.request<Result>("put", baseUrlApi("banner/update"), {
    data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

/** banner 删除 */
export const delBanner = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("banner/del"), { data });
};

/** banner 改变状态 */
export const changeBannerStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("banner/changeStatus"), {
    data
  });
};

/** aliOss 获取配置 */
export const getAliOss = () => {
  return http.request<Result>("post", baseUrlApi("config/getAliOss"));
};

/** aliOss 保存配置 */
export const saveAliOss = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("config/aliOssSave"), {
    data
  });
};
