import { onMounted, toRaw, reactive, ref, h } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import editForm from "../form.vue";
import {
  addBBusiness,
  updateBBusiness,
  bBusinessList,
  delBBusiness
} from "./api";
import { addDialog } from "@/components/ReDialog";
import { message } from "@/utils/message";
import type { FormItemProps } from "../utils/types";
import { deviceDetection } from "@pureadmin/utils";
import type { Result } from "@/api/utils";

export function getBBusiness() {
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
      label: "uuid",
      prop: "uuid",
      width: "100px"
    },
    {
      label: "昵称",
      prop: "nickname"
    },
    {
      label: "状态",
      prop: "status"
    },
    {
      label: "所属BD",
      prop: "bd_name"
    },
    {
      label: "bd_uid",
      prop: "bd_uid",
      hide: true
    },
    {
      label: "所属admin",
      prop: "super_name"
    },
    {
      label: "admin_uid",
      prop: "super_uid",
      hide: true
    },
    {
      label: "是否押金",
      prop: "has_deposit_txt",
    },
    {
      label: "has_deposit",
      prop: "has_deposit",
      hide: true
    },
    {
      label: "提交押金时间",
      prop: "deposit_time",
      width: "180px"
    },
    {
      label: "back_deposit",
      prop: "back_deposit",
      hide: true
    },
    {
      label: "是否退还押金",
      prop: "back_deposit_txt",
    },
    {
      label: "退还押金时间",
      prop: "back_deposit_time",
      width: "180px"
    },
    {
      label: "操作人",
      prop: "create_admin_name",
      width: "100px"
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
    const { data } = await bBusinessList(toRaw(form));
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
      title: title + `B商`,
      props: {
        formInline: {
          uid: row?.uid ?? "",
          nickname: row?.nickname ?? "",
          super_uid: row?.super_uid ?? "",
          bd_uid: row?.bd_uid ?? "",
          has_deposit: row?.has_deposit ?? 0,
          back_deposit: row?.back_deposit ?? 0,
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
              addBBusiness(curData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  fail(data);
                }
              });
            } else {
              updateBBusiness(curData).then(data => {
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
    delBBusiness(row).then(data => {
      if (data?.success) {
        message(`您取消了${row.nickname}的B商身份`, { type: "success" });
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
