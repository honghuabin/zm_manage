import { onMounted, toRaw, reactive, ref } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { types } from "./enums";
import { index } from "./api";

export function getDiamondChangeLog() {
  // 列表查询条件
  const form = reactive({
    uid: "",
    date: "",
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
      label: "uuid",
      prop: "uuid"
    },
    {
      label: "用户昵称",
      prop: "nickname"
    },
    {
      label: "类型",
      prop: "type_text"
    },
    {
      label: "变更前",
      prop: "before"
    },
    {
      label: "变更数量",
      prop: "change"
    },
    {
      label: "变更后",
      prop: "after"
    },
    {
      label: "时间",
      prop: "create_time"
    },
    {
      label: "备注",
      prop: "remark"
    },
    {
      label: "扩展",
      prop: "extend"
    }
  ];

  // 查询
  async function onSearch() {
    loading.value = true;
    const { data } = await index(toRaw(form));
    dataList.value = data.list;
    pagination.total = data.total;
    pagination.pageSize = data.pageSize;
    pagination.currentPage = data.currentPage;

    setTimeout(() => {
      loading.value = false;
    }, 500);
  }

  onMounted(async () => {
    onSearch();
  });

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

  const resetForm = formEl => {
    if (!formEl) return;
    formEl.resetFields();
    form.pageSize = pagination.pageSize;
    form.page = 1;
    onSearch();
  };

  return {
    form,
    loading,
    pagination,
    dataList,
    columns,
    onSearch,
    resetForm,
    handleSizeChange,
    handleCurrentChange
  };
}
