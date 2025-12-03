import { http } from "@/utils/http";
import { baseUrlApi } from "@/api/utils";
import type { Result, ResultTable } from "@/api/utils";

/** 代理列表 */
export const agentList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("agent/index"), {
    data
  });
};

/** 新增代理 */
export const addAgent = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("agent/add"), {
    data
  });
};

/** 修改代理 */
export const updateAgent = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("agent/update"), {
    data
  });
};

/** 删除代理 */
export const delAgent = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("agent/del"), {
    data
  });
};

/** 改变代理状态 */
export const changeAgentStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("agent/change-status"), {
    data
  });
};

/** 获取代理列表 */
export const getAgents = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("agent/get-agents"), {
    data
  });
};
