import { toRaw, reactive, ref } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { mutedList, cancelMuted } from "./api";
import { message } from "@/utils/message";

export function getMuted() {
  // 列表查询条件
  const form = reactive({
    room_id: 0,
    page: 1,
    pageSize: 10
  });

  // 分页插件
  const pagination = reactive<PaginationProps>({
    total: 0,
    pageSize: 20,
    currentPage: 1,
    background: true
  });

  // 接收接口返回列表数据
  const dataList = ref([]);
  // 定义一个load动画
  const loading = ref(true);
  // 定义每行显示数据
  const columns: TableColumnList = [
    {
      label: "uid",
      prop: "uid"
    },
    {
      label: "昵称",
      prop: "nickname",
    },
    {
      label: "开始时间",
      prop: "begin_time"
    },
    {
      label: "结束时间",
      prop: "end_time"
    },
    {
      label: "操作时间",
      prop: "act_time"
    },
    {
      label: "操作人",
      prop: "act_nickname"
    },
    {
      label: "操作",
      fixed: "right",
      width: "180px",
      slot: "operation"
    }
  ];

  // 查询
  async function onSearch() {
    loading.value = true;
    const { data } = await mutedList(toRaw(form));
    dataList.value = data.list;
    pagination.total = data.total;
    pagination.pageSize = data.pageSize;
    pagination.currentPage = data.currentPage;

    setTimeout(() => {
      loading.value = false;
    }, 500);
  }

  // 每页显示记录数变更
  function handleSizeChange(val: number) {
    form.pageSize = val;
    onSearch();
  }

  // 页数变换
  function handleCurrentChange(val: number) {
    form.page = val;
    onSearch();
  }

  function removeMuted(row) {
    cancelMuted(row) // 这应该是你的API调用方法
      .then(data => {
        if (data.success) {
          message(`已解除${row.nickname}的禁言`, {
            type: "success"
          });
          // 刷新列表数据
          onSearch();
        } else {
          message(`操作失败: ${data.message || "未知错误"}`, {
            type: "error"
          });
        }
      })
      .catch(error => {
        message(`操作失败: ${error.message || "未知错误"}`, {
          type: "error"
        });
      });
  }

  return {
    form,
    loading,
    pagination,
    dataList,
    columns,
    onSearch,
    removeMuted,
    handleSizeChange,
    handleCurrentChange
  };
}
