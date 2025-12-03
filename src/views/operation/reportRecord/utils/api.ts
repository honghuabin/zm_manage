import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";
import type { ReportResponse } from "./types";

/** 举报列表 */
export const reportRecordList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("report-record/index"), {
    data
  });
};

/** 处理举报列表 */
export const finishReportRecord = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("report-record/finish"), {
    data
  });
};

/** 获取举报类型 */
export const getReportTypes = (data?: object) => {
  return http.request<ReportResponse>("post", baseUrlApi("report-type/data"), {
    data
  });
};
