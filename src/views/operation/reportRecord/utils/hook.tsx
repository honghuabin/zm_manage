import { h, onMounted, reactive, ref, toRaw } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { reportObjTypes } from "./enums";
import dayjs from "dayjs";
import { usePublicHooks } from "@/views/system/hooks";
import { addDialog } from "@/components/ReDialog";
import {
  reportRecordList,
  getReportTypes,
  finishReportRecord
} from "@/views/operation/reportRecord/utils/api";
import { deviceDetection } from "@pureadmin/utils";
import { message } from "@/utils/message";
import type { Result } from "@/api/utils";
import editForm from "../form.vue";
import type { FormItemProps, ReportItem } from "./types";

export function getReportRecord() {
  // 定义查询分页
  const form = reactive({
    report_uid: 0,
    status: null,
    report_obj_type: 0,
    report_obj_id: 0,
    start_date: "",
    end_date: "",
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

  const { tagStyle } = usePublicHooks();

  const reportTypes = ref<Array<ReportItem>>([]);

  // 获取举报类型
  function initReportTypes() {
    getReportTypes().then(data => {
      reportTypes.value = data.data;
    });
  }

  // 列表显示数据
  const columns: TableColumnList = [
    {
      label: "ID",
      prop: "id"
    },
    {
      label: "举报人uid",
      prop: "report_uid"
    },
    {
      label: "举报对象",
      prop: "report_obj_type",
      cellRenderer: ({ row }) => {
        const typeItem = reportObjTypes.find(item => item.value === row.report_obj_type);
        const label = typeItem?.label || row.report_obj_type; // 找不到则显示原始值
        return (
          <el-tag type={row.type == 1 ? "success" : "warning"}>{label}</el-tag>
        );
      }
    },
    {
      label: "被举报人对象id",
      prop: "report_obj_id"
    },
    {
      label: "举报类型",
      prop: "report_type_id",
      cellRenderer: ({ row }) => {
        const typeItem = reportTypes.value.find(
          item => item.value === row.report_type_id
        );
        return typeItem?.label || row.report_type_id; // 找不到则显示原始值
      }
    },
    {
      label: "举报内容",
      prop: "content"
    },
    {
      label: "状态",
      prop: "status",
      width: 100,
      cellRenderer: ({ row, props }) => (
        <el-tag size={props.size} style={tagStyle.value(row.status)}>
          {row.status === 1 ? "待处理" : "已处理"}
        </el-tag>
      )
    },
    {
      label: "创建时间",
      prop: "createTime",
      minWidth: 160,
      formatter: ({ createTime }) =>
        dayjs(createTime).format("YYYY-MM-DD HH:mm:ss")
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
    const { data } = await reportRecordList(toRaw(form));
    dataList.value = data.list;
    pagination.total = data.total;
    pagination.pageSize = data.pageSize;
    pagination.currentPage = data.currentPage;

    setTimeout(() => {
      loading.value = false;
    }, 500);
  }

  onMounted(async () => {
    initReportTypes();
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
      title: `处理举报记录`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          report_uid: row?.report_uid ?? 0,
          report_obj_type: row?.report_obj_type ?? 1,
          report_type_id: row?.report_type_id ?? 0,
          content: row?.content ?? "",
          report_obj_id: row?.report_obj_id ?? 0,
          status: row?.status ?? 1,
          create_time: row?.create_time ?? 0,
          finish_time: row?.finish_time ?? 0,
          finish_uid: row?.finish_uid ?? 0,
          finish_content: row?.finish_content ?? ""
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
          message(`您处理了举报记录id = ${curData.id}的这条数据`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`您处理了举报记录失败, ${data.message}`, {
            type: "error"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            // curData.finish_uid = useUserStoreHook()?.id; // 设置处理人id，本来应该是接口那边根据token去获取处理人是谁的
            finishReportRecord(curData).then(data => {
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

  return {
    form,
    loading,
    dataList,
    pagination,
    columns,
    openDialog,
    onSearch,
    initReportTypes,
    handleSizeChange,
    handleCurrentChange
  };
}
