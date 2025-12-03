import { onMounted, toRaw, reactive, ref, h } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { types } from "./enums";
import editForm from "../form.vue";
import { addDiamondOperate, diamondOperateList } from "./api";
import { addDialog } from "@/components/ReDialog";
import { message } from "@/utils/message";
import type { FormItemProps } from "../utils/types";
import { deviceDetection } from "@pureadmin/utils";
import type { Result } from "@/api/utils";

export function getDiamondOperate() {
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
      label: "id",
      prop: "id"
    },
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
      prop: "type",
      cellRenderer: ({ row }) => {
        const typeItem = types.find(item => item.value === row.type);
        const label = typeItem?.label || row.type; // 找不到则显示原始值
        return (
          <el-tag type={row.type == 1 ? "warning" : "success"}>{label}</el-tag>
        );
      }
    },
    {
      label: "变更钻石数量",
      prop: "change_diamond_num"
    },
    {
      label: "操作时间",
      prop: "create_time"
    },
    {
      label: "操作人",
      prop: "create_admin_name"
    },
    {
      label: "备注",
      prop: "remark"
    }
  ];

  // 查询
  async function onSearch() {
    loading.value = true;
    const { data } = await diamondOperateList(toRaw(form));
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
      title: title + `用户钻石变更操作`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          uid: row?.uid ?? "",
          type: row?.type ?? 1,
          change_diamond_num: row?.change_diamond_num ?? 0,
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
          message(`操作成功`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`操作失败, ${data.message}`, {
            type: "success"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            addDiamondOperate(curData).then(data => {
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

  return {
    form,
    loading,
    pagination,
    dataList,
    columns,
    openDialog,
    onSearch,
    resetForm,
    handleSizeChange,
    handleCurrentChange
  };
}
