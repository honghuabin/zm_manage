import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 举报类型列表 */
export const reportTypeList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("report-type/index"), {
    data
  });
};

/** 新增举报类型 */
export const addReportType = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("report-type/add"), {
    data
  });
};

/** 编辑举报类型 */
export const updateReportType = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("report-type/update"), {
    data
  });
};

/** 删除举报类型 */
export const delReportType = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("report-type/del"), {
    data
  });
};
