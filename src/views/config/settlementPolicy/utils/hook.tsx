import { onMounted, toRaw, reactive, ref, h } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import editForm from "../form.vue";
import {
  addSettlementPolicy,
  updateSettlementPolicy,
  settlementPolicyList,
  delSettlementPolicy
} from "./api";
import { addDialog } from "@/components/ReDialog";
import { message } from "@/utils/message";
import type { FormItemProps } from "../utils/types";
import { deviceDetection } from "@pureadmin/utils";
import type { Result } from "@/api/utils";

export function getSettlementPolicy() {
  // 列表查询条件
  const form = reactive({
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
  // 定义form表单
  const formRef = ref();
  // 定义每行显示数据
  const columns: TableColumnList = [
    {
      label: "id",
      prop: "id",
      width: "60px"
    },
    {
      label: "coins",
      prop: "coins",
      minWidth: "120px"
    },
    {
      label: "主播基本工资($)",
      prop: "base_salary",
      minWidth: "120px"
    },
    {
      label: "主播时长要求",
      prop: "show_limit_time",
      minWidth: "120px"
    },
    {
      label: "主播时长要求(H)",
      prop: "limit_time",
      hide: true
    },
    {
      label: "主播时长奖励($)",
      prop: "time_reward",
      minWidth: "120px"
    },
    {
      label: "主播工资($)",
      prop: "anchor_salary",
      minWidth: "120px"
    },
    {
      label: "代理工资($)",
      prop: "agent_salary",
      minWidth: "120px"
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
    const { data } = await settlementPolicyList(toRaw(form));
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

  // 处理
  function openDialog(title = "新增", row?: FormItemProps) {
    addDialog({
      title: title + `代理`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          coins: row?.coins ?? 0,
          base_salary: row?.base_salary ?? 0,
          limit_time: row?.limit_time ?? 0,
          time_reward: row?.time_reward ?? 0,
          agent_salary: row?.agent_salary ?? 0
        }
      },
      width: "40%",
      draggable: true,
      fullscreen: deviceDetection(),
      fullscreenIcon: true,
      closeOnClickModal: false,
      contentRenderer: () => h(editForm, { ref: formRef, formInline: null }),
      beforeSure: (done, { options }) => {
        const FormRef = formRef.value.getRef();
        const curData = options.props.formInline as FormItemProps;
        function chores() {
          message(`操作成功`, { type: "success" });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`操作失败, ${data.message}`, { type: "error" });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            if (title == "新增") {
              addSettlementPolicy(curData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  fail(data);
                }
              });
            } else {
              updateSettlementPolicy(curData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  fail(data);
                }
              });
            }
          }
        });
      }
    });
  }

  function handleDelete(row) {
    delSettlementPolicy(row).then(data => {
      if (data?.success) {
        message(`删除成功`, { type: "success" });
        onSearch();
      } else {
        message(data?.message, { type: "error" });
      }
    });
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
    openDialog,
    handleDelete,
    onSearch,
    resetForm,
    handleSizeChange,
    handleCurrentChange
  };
}
