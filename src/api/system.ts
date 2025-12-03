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

/** 获取系统管理-用户管理列表 */
export const getUserList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("admin/index"), { data });
};

/** 获取系统管理-用户管理-增加用户 */
export const addUser = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("admin/add"), { data });
};

/** 获取系统管理-用户管理-编辑用户 */
export const updateUser = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("admin/update"), {
    data
  });
};

/** 获取系统管理-用户管理-重置密码 */
export const resetUserPassword = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("admin/reset-password"), {
    data
  });
};

/** 获取系统管理-用户管理-修改用户状态 */
export const changeUserStatus = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("admin/change-status"), {
    data
  });
};

/** 获取系统管理-用户管理-删除用户 */
export const delUser = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("admin/del"), { data });
};

/** 获取系统管理-用户管理-设置用户角色 */
export const setUserRole = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("admin/set-roles"), { data });
};

/** 系统管理-用户管理-获取所有角色列表 */
export const getAllRoleList = () => {
  return http.request<Result>("get", baseUrlApi("admin-role/all-role"));
};

/** 系统管理-用户管理-根据userId，获取对应角色id列表（userId：用户id） */
export const getRoleIds = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("admin/user-role-ids"), {
    data
  });
};

/** 获取系统管理-角色管理列表 */
export const getRoleList = (data?: object) => {
  return http.request<ResultTable>("post", baseUrlApi("admin-role/index"), {
    data
  });
};

/** 添加系统管理-角色 */
export const addRole = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("admin-role/add"), { data });
};

/** 更新系统管理-角色 */
export const updateRole = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("admin-role/update"), {
    data
  });
};

/** 更新系统管理-角色状态 */
export const changeRoleStatus = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("admin-role/change-status"), {
    data
  });
};

/** 获取角色管理-权限-菜单权限 */
export const getRoleMenu = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("admin/power"), { data });
};

/** 获取角色管理-权限-菜单权限-根据角色 id 查对应菜单 */
export const getRoleMenuIds = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("admin-role/role-power"), {
    data
  });
};

/** 获取角色管理-权限-菜单权限-根据角色 id 设置权限 */
export const setRoleMenuIds = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("admin-role/set-role-power"), {
    data
  });
};

/** 获取角色管理-删除角色 */
export const delRole = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("admin-role/del"), { data });
};

/** 获取系统管理-菜单管理列表 */
export const getMenuList = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("menu/index"), { data });
};

/** 添加系统管理-菜单 */
export const addMenu = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("menu/add"), { data });
};

/** 更新系统管理-菜单 */
export const updateMenu = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("menu/update"), { data });
};

/** 删除系统管理-菜单 */
export const delMenu = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("menu/del"), { data });
};

/** 获取系统管理-部门管理列表 */
export const getDeptList = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("dept/index"), { data });
};

/** 添加系统管理-部门 */
export const addDept = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("dept/add"), { data });
};

/** 更新系统管理-部门 */
export const updateDept = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("dept/update"), { data });
};

/** 删除系统管理-部门 */
export const delDept = (data?: object) => {
  return http.request<Result>("post", baseUrlApi("dept/del"), { data });
};

/** 获取系统监控-在线用户列表 */
export const getOnlineLogsList = (data?: object) => {
  return http.request<ResultTable>("post", "/online-logs", { data });
};

/** 获取系统监控-登录日志列表 */
export const getLoginLogsList = (data?: object) => {
  return http.request<ResultTable>("post", "/login-logs", { data });
};

/** 获取系统监控-操作日志列表 */
export const getOperationLogsList = (data?: object) => {
  return http.request<ResultTable>("post", "/operation-logs", { data });
};

/** 获取系统监控-系统日志列表 */
export const getSystemLogsList = (data?: object) => {
  return http.request<ResultTable>("post", "/system-logs", { data });
};

/** 获取系统监控-系统日志-根据 id 查日志详情 */
export const getSystemLogsDetail = (data?: object) => {
  return http.request<Result>("post", "/system-logs-detail", { data });
};
