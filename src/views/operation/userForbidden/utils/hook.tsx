import { onMounted, toRaw, reactive, ref, h } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { status, forbiddenTime } from "./enums";
import editForm from "../form.vue";
import { unForbiddenUser, addUserForbidden, userForbiddenList } from "./api";
import { addDialog } from "@/components/ReDialog";
import { message } from "@/utils/message";
import type { FormItemProps } from "../utils/types";
import { deviceDetection } from "@pureadmin/utils";
import type { Result } from "@/api/utils";

export function getForbiddenUser() {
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
      label: "身份",
      prop: "user_role"
    },
    // {
    //   label: "状态",
    //   prop: "status_txt"
    //   // width: "140px",
    //   // cellRenderer: ({ row }) => {
    //   //   const typeItem = status.find(item => item.value === row.status);
    //   //   const label = typeItem?.label || row.status; // 找不到则显示原始值
    //   //   const color = typeItem?.color || "black";
    //   //   return <el-tag color={color}>{label}</el-tag>;
    //   // }
    // },
    {
      label: "封禁日期",
      prop: "create_time",
      width: "180px"
    },
    {
      label: "封禁方式",
      prop: "type_txt"
      // width: "120px",
      // cellRenderer: ({ row }) => {
      //   const typeItem = forbiddenTime.find(item => item.value === row.type);
      //   const label = typeItem?.label || row.type; // 找不到则显示原始值
      //   const color = typeItem?.color || "black";
      //   return <el-tag color={color}>{label}</el-tag>;
      // }
    },
    {
      label: "到期日期",
      prop: "end_time",
      width: "180px"
    },
    {
      label: "操作人",
      prop: "admin_user"
    },
    {
      label: "备注",
      prop: "remark"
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
    const { data } = await userForbiddenList(toRaw(form));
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
  function openDialog(row?: FormItemProps) {
    addDialog({
      title: `修改用户`,
      props: {
        formInline: {
          uid: row?.uid ?? "",
          nickname: row?.nickname ?? "",
          type: row?.type ?? "",
          remark: row?.remark ?? ""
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
          message(`您新增了${curData.nickname}的这条数据`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`您新增失败, ${data.message}`, {
            type: "error"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            addUserForbidden(curData).then(data => {
              if (data.success) {
                chores();
              } else {
                fail(data);
              }
            });
          }
        });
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

  function handleDelete(row) {
    unForbiddenUser({ uid: row.uid }).then(() => {
      message(`您解除了了${row.nicnkame}封禁`, { type: "success" });
      onSearch();
    });
  }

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
