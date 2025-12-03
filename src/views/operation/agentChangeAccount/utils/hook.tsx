import { onMounted, toRaw, reactive, ref } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { status, methods } from "./enums";
import { applyList, passApply, refuseApply } from "./api";
import { message } from "@/utils/message";

export function getAgentChangeAccount() {
  // 列表查询条件
  const form = reactive({
    uid: "",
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
      label: "id",
      prop: "id",
      width: "60px"
    },
    {
      label: "uid",
      prop: "uid",
      width: "100px"
    },
    {
      label: "代理昵称",
      prop: "nickname",
      width: "120px"
    },
    {
      label: "方式",
      prop: "type",
      width: "80px",
      cellRenderer: ({ row }) => {
        const typeItem = methods.find(
          item => item.value === row.receive_method
        );
        return typeItem?.label || row.receive_method; // 找不到则显示原始值
      }
    },
    {
      label: "账号",
      prop: "receive_account",
      minWidth: "200px"
    },
    {
      label: "名称",
      prop: "receive_name",
      minWidth: "220px"
    },
    {
      label: "申请时间",
      prop: "create_time",
      width: "180px"
    },
    {
      label: "状态",
      prop: "status",
      width: "100px",
      cellRenderer: ({ row }) => {
        const typeItem = status.find(item => item.value === row.status);
        const label = typeItem?.label || row.status; // 找不到则显示原始值
        const tag_type = typeItem?.icon || "";
        if (tag_type) {
          return <el-tag type={tag_type}>{label}</el-tag>;
        }
        return <el-tag>{label}</el-tag>;
      }
    },
    {
      label: "审核时间",
      prop: "confirm_time",
      width: "180px"
    },
    {
      label: "审核人",
      prop: "confirm_name"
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
    const { data } = await applyList(toRaw(form));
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

  function pass(row) {
    passApply(row).then(data => {
      if (data.success) {
        message(`处理成功`, {
          type: "error"
        });
      } else {
        message(`处理失败` + data.message, { type: "error" });
      }
    });
  }

  function refuse(row) {
    refuseApply(row).then(data => {
      if (data.success) {
        message(`处理成功`, {
          type: "success"
        });
        onSearch();
      } else {
        message(`处理失败` + data.message, { type: "error" });
      }
    });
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
    pass,
    onSearch,
    resetForm,
    refuse,
    handleSizeChange,
    handleCurrentChange
  };
}
