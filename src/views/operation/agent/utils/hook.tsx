import { onMounted, toRaw, reactive, ref, h, nextTick } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { receiveMethod, types } from "./enums";
import editForm from "../form.vue";
import {
  addAgent,
  updateAgent,
  agentList,
  delAgent,
  changeAgentStatus
} from "./api";
import { addDialog } from "@/components/ReDialog";
import { message } from "@/utils/message";
import type { FormItemProps } from "../utils/types";
import { deviceDetection } from "@pureadmin/utils";
import type { Result } from "@/api/utils";
import dayjs from "dayjs";
import { ElMessageBox } from "element-plus";
import { hasPerms } from "@/utils/auth";
import { usePublicHooks } from "@/views/system/hooks";
import { COUNTRY_OPTIONS } from "@/utils/country";

export function getAgent() {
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

  // 用于阻止列表数据初始化时，因为onchange设置了方法，然后val与默认值不一样导致的错误
  const readyMap = ref<Record<number, boolean>>({});
  const { switchStyle } = usePublicHooks();
  const statusLoadMap = ref({});
  // 接收接口返回列表数据
  const dataList = ref([]);
  // 定义一个load动画
  const loading = ref(true);
  // 定义form表单
  const formRef = ref();
  // 定义每行显示数据
  const columns: TableColumnList = [
    {
      label: "uid",
      prop: "uid",
      width: "60px"
    },
    {
      label: "昵称",
      prop: "nickname"
    },
    {
      label: "国家",
      prop: "country_code",
      width: "150px",
      cellRenderer: ({ row }) => {
        const typeItem = COUNTRY_OPTIONS.find(
          item => item.value === row.country_code
        );
        return typeItem?.label || row.country_code;
      }
    },
    {
      label: "类型",
      prop: "type",
      width: "150px",
      cellRenderer: ({ row }) => {
        const typeItem = types.find(item => item.value === row.type);
        const label = typeItem?.label || row.type; // 找不到则显示原始值
        const type = typeItem?.type || "";
        if (type) {
          return <el-tag type={type}>{label}</el-tag>;
        }
        return <el-tag>{label}</el-tag>;
      }
    },
    {
      label: "所属BD",
      prop: "bd_nickname"
    },
    { prop: "bd_uid", hide: true },
    {
      label: "所属admin",
      prop: "admin_nickname"
    },
    { prop: "admin_uid", hide: true },
    {
      label: "收款方式",
      prop: "receive_method",
      width: "100px",
      cellRenderer: ({ row }) => {
        const typeItem = receiveMethod.find(
          item => item.value === row.receive_method
        );
        const label = typeItem?.label || row.receive_method; // 找不到则显示原始值
        const type = typeItem?.type || "";
        if (type) {
          return <el-tag type={type}>{label}</el-tag>;
        }
        return <el-tag>{label}</el-tag>;
      }
    },
    {
      label: "收款账户",
      prop: "receive_account",
      width: "120px"
    },
    {
      label: "收款姓名",
      prop: "receive_name"
    },
    {
      label: "code",
      prop: "code",
      width: "100px"
    },
    {
      label: "绑定偶像数",
      prop: "anchor_num",
      width: "100px"
    },
    {
      label: "入驻时间",
      prop: "create_time",
      formatter: ({ create_time }) =>
        dayjs.unix(create_time).format("YYYY-MM-DD HH:mm:ss")
    },
    {
      label: "状态",
      prop: "status",
      width: "80px",
      cellRenderer: scope => (
        <el-switch
          size={scope.props.size === "small" ? "small" : "default"}
          loading={statusLoadMap.value[scope.index]?.loading}
          v-model={scope.row.status}
          active-value={0}
          inactive-value={1}
          active-text="开启"
          inactive-text="取消"
          inline-prompt
          style={switchStyle.value}
          disabled={!hasPerms("agent:changeStatus:btn")}
          onChange={() => onChange(scope as any)}
        />
      )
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
    const { data } = await agentList(toRaw(form));

    // 看给每行数据搞一个事件监听属性，设置为false
    readyMap.value = {};
    data.list.forEach((_, index) => {
      readyMap.value[index] = false; // 初始化时不触发事件
    });

    dataList.value = data.list;
    pagination.total = data.total;
    pagination.pageSize = data.pageSize;
    pagination.currentPage = data.currentPage;

    // 等下一帧让表格渲染完成，再全部打开 ready
    nextTick(() => {
      data.list.forEach((_, index) => {
        readyMap.value[index] = true;
      });
    });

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
          uid: row?.uid ?? "",
          nickname: row?.nickname ?? "",
          admin_uid: row?.admin_uid ?? "",
          bd_uid: row?.bd_uid ?? "",
          type: row?.type ?? "",
          country_code: row?.country_code ?? "",
          receive_method: row?.receive_method ?? 1,
          receive_account: row?.receive_account ?? "",
          receive_name: row?.receive_name ?? "",
          title: title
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
          message(`您` + title + `了${curData.nickname}的这条数据`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`您` + title + `失败, ${data.message}`, {
            type: "error"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            if (title == "新增") {
              addAgent(curData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  fail(data);
                }
              });
            } else {
              updateAgent(curData).then(data => {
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
    delAgent(row).then(data => {
      if (data?.success) {
        message(`您删除了代理 ${row.nickname}`, { type: "success" });
        onSearch();
      } else {
        message(data?.message, { type: "error" });
      }
    });
  }

  function onChange({ row, index }) {
    if (!readyMap.value[index]) {
      // 阻止初始化阶段触发
      return;
    }
    ElMessageBox.confirm(
      `确认要<strong>${
        row.status === 1 ? "取消" : "开启"
      }</strong><strong style='color:var(--el-color-primary)'>${
        row.nickname
      }</strong>用户吗?`,
      "系统提示",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
        dangerouslyUseHTMLString: true,
        draggable: true
      }
    )
      .then(() => {
        statusLoadMap.value[index] = Object.assign(
          {},
          statusLoadMap.value[index],
          {
            loading: true
          }
        );
        changeAgentStatus(row) // 这应该是你的API调用方法
          .then(() => {
            // 3. API成功响应后
            message(`已${row.status === 1 ? "取消" : "开启"}${row.nickname}`, {
              type: "success"
            });
            // 刷新列表数据
            onSearch();
          })
          .catch(error => {
            // 4. 处理API错误
            message(`操作失败: ${error.message || "未知错误"}`, {
              type: "error"
            });
          })
          .finally(() => {
            // 5. 无论成功或失败都关闭加载状态
            statusLoadMap.value[index] = {
              ...statusLoadMap.value[index],
              loading: false
            };
          });
      })
      .catch(() => {
        row.status === 1 ? (row.status = 0) : (row.status = 1);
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
