import { h, onMounted, reactive, ref, toRaw } from "vue";
import { types } from "@/views/config/reportType/utils/enums";
import { message } from "@/utils/message";
import type { Result } from "@/api/utils";
import {
  reportTypeList,
  addReportType,
  updateReportType,
  delReportType
} from "@/views/config/reportType/utils/api";
import type { PaginationProps } from "@pureadmin/table";
import type { FormItemProps } from "@/views/config/reportType/utils/types";
import { addDialog } from "@/components/ReDialog/index";
import { deviceDetection } from "@pureadmin/utils";
import editForm from "@/views/config/reportType/form.vue";

export function getReportType() {
  // 定义查询分页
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

  // 定义列表内容
  const dataList = ref([]);
  // 定义一个load动画
  const loading = ref(true);
  // 定义form表单
  const formRef = ref();

  // 列表显示数据
  const columns: TableColumnList = [
    {
      label: "id",
      prop: "id"
    },
    {
      label: "文本",
      prop: "content"
    },
    {
      label: "类型",
      prop: "type",
      cellRenderer: ({ row }) => {
        const typeItem = types.find(item => item.value === row.type);
        const label = typeItem?.label || row.type; // 找不到则显示原始值
        const type = typeItem?.type || ""; // 找不到则显示空
        return <el-tag type={type}>{label}</el-tag>;
      }
    },
    {
      label: "操作",
      fixed: "right",
      slot: "operation"
    }
  ];

  // 查询
  async function onSearch() {
    loading.value = true;
    const { data } = await reportTypeList(toRaw(form));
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

  // 新增或编辑数据
  function openDialog(title = "新增", row?: FormItemProps) {
    addDialog({
      title: `${title}举报类型`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          content: row?.content ?? "",
          type: row?.type ?? 1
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
          message(`您${title}了举报类型为${curData.content}的这条数据`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`您${title}举报类型失败, ${data.message}`, {
            type: "success"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            // 表单规则校验通过
            if (title === "新增") {
              // 实际开发先调用新增接口，再进行下面操作
              addReportType(curData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  fail(data);
                }
              });
            } else {
              // 实际开发先调用修改接口，再进行下面操作
              updateReportType(curData).then(data => {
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

  // 删除
  function handleDelete(row) {
    delReportType(row).then(data => {
      if (data?.success) {
        message(`您删除了举报内容为${row.content}的这条数据`, {
          type: "success"
        });
        onSearch();
      } else {
        message(data?.message, { type: "error" });
      }
    });
  }

  return {
    dataList,
    loading,
    columns,
    pagination,
    onSearch,
    openDialog,
    handleDelete,
    handleSizeChange,
    handleCurrentChange
  };
}
