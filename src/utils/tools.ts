import type { Ref } from "vue";
import { message } from "@/utils/message";
import { ElMessageBox } from "element-plus";
import { hasPerms } from "@/utils/auth";
import type { Result } from "@/api/utils";

/**
 * 状态切换公共方法
 * @param params - 状态切换参数
 * @param params.perm - 权限标识（如 "roomType:changeStatus:btn"）
 * @param params.row - 当前行数据
 * @param params.index - 当前行索引
 * @param params.switchLoadMap - 加载状态映射对象（ref）
 * @param params.apiFunc - 调用的API函数（需返回Promise）
 * @param params.statusMap - 状态值与文本的映射（如 { active: 1, inactive: 2, activeText: '启用', inactiveText: '禁用' }）
 * @param params.refreshFunc - 刷新列表的函数
 * @param params.nameKey - 行数据中名称字段的key（默认 'name'）
 */
export function handleStatusChange<T = any>(params: {
  perm: string;
  row: T & { status: number };
  index: number;
  switchLoadMap: Ref<Record<number, { loading: boolean }>>;
  apiFunc: (row: T) => Promise<Result>;
  statusMap: {
    active: number;
    inactive: number;
    activeText: string;
    inactiveText: string;
  };
  refreshFunc: () => void;
  nameKey?: string;
  idKey?: string;
}) {
  const {
    perm,
    row,
    index,
    switchLoadMap,
    apiFunc,
    statusMap,
    refreshFunc,
    nameKey = "name"
  } = params;
  // console.log("点击时传递过来的数据已经修改了，列表中是1，传递过来的是2", row);
  const originalStatus =
    row.status === statusMap.active ? statusMap.inactive : statusMap.active;

  // 1. 权限检查
  if (!hasPerms(perm)) {
    message(`你没有${statusMap.activeText}/${statusMap.inactiveText}权限`, {
      type: "error"
    });
    // 恢复状态（权限不足时）
    row.status = originalStatus;
    return;
  }

  // 根据原始状态判断目标操作
  const isActive = originalStatus === statusMap.active;
  const targetStatusText = isActive
    ? statusMap.inactiveText
    : statusMap.activeText;

  // 3. 显示确认框
  ElMessageBox.confirm(
    `确认要<strong>${targetStatusText}</strong><strong style='color:var(--el-color-primary)'>${row[nameKey]}</strong>吗?`,
    "系统提示",
    {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
      dangerouslyUseHTMLString: true,
      draggable: true
    }
  )
    .then(async () => {
      // 4. 设置加载状态
      switchLoadMap.value[index] = {
        ...switchLoadMap.value[index],
        loading: true
      };

      try {
        // 调用API并获取返回值
        const response = await apiFunc(row);

        // 检查接口返回的success字段
        if (response?.success) {
          message(`${targetStatusText}成功：${row[nameKey]}`, {
            type: "success"
          });
          refreshFunc();
        } else {
          // 接口返回失败（如业务逻辑错误）
          throw new Error(response?.message || `${targetStatusText}失败`);
        }
      } catch (error: any) {
        // 7. 失败处理
        message(`${targetStatusText}失败：${error.message || "未知错误"}`, {
          type: "error"
        });
        // 恢复状态（API失败时）
        row.status = originalStatus;
      } finally {
        // 8. 关闭加载状态
        switchLoadMap.value[index] = {
          ...switchLoadMap.value[index],
          loading: false
        };
      }
    })
    .catch(() => {
      // 9. 取消确认时恢复状态
      row.status = originalStatus;
    });
}
