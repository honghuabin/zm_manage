import { onMounted, toRaw, reactive, ref } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { status } from "./enums";
import { rechargeOrderList } from "./api";

export function getRechargeOrder() {
  // 列表查询条件
  const form = reactive({
    uid: "",
    order_num: "",
    status: "",
    regDate: "",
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
      label: "订单号",
      prop: "order_num",
      width: "120px"
    },
    {
      label: "用户",
      prop: "uid",
      width: "100px"
    },
    {
      label: "商品id",
      prop: "recharge_goods_id",
      width: "100px"
    },
    {
      label: "商品价格",
      prop: "price",
      minWidth: "100px"
    },
    {
      label: "钻石数量",
      prop: "num",
      minWidth: "100px"
    },
    {
      label: "赠送数量",
      prop: "send_num",
      minWidth: "100px"
    },
    {
      label: "扩展参数",
      prop: "extend",
      minWidth: "120px"
    },
    {
      label: "创建时间",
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
      label: "回调时间",
      prop: "callback_time",
      width: "180px"
    },
    {
      label: "回调采纳数",
      prop: "callback_params"
    }
  ];

  // 查询
  async function onSearch() {
    loading.value = true;
    const { data } = await rechargeOrderList(toRaw(form));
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
