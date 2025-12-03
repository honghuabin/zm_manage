import { h, onMounted, reactive, ref, toRaw } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { addDialog } from "@/components/ReDialog";
import {
  updateRoomList,
  updateRoomInfoPass,
  updateRoomInfoRefuse
} from "@/views/operation/updateRoomInfo/utils/api";
import { deviceDetection } from "@pureadmin/utils";
import { message } from "@/utils/message";
import type { Result } from "@/api/utils";
import editForm from "../form.vue";
import type { FormItemProps } from "./types";
import {confirmZonePass} from "@/views/operation/confirmZone/utils/api";

export function getUpdateRoomInfo() {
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
      label: "ID",
      prop: "id"
    },
    {
      label: "房间id",
      prop: "room_id"
    },
    {
      label: "封面",
      prop: "cover",
      cellRenderer: ({ row }) => (
        <el-image
          fit="fill"
          preview-teleported={true}
          src={row.cover || ""}
          preview-src-list={Array.of(row.cover || "")}
          class="w-[200px] h-[50px]"
        />
      ),
      width: 90
    },
    {
      label: "名称",
      prop: "name"
    },
    {
      label: "介绍",
      prop: "introduce"
    },
    {
      label: "状态",
      prop: "status",
      hide: true
    },
    {
      label: "状态",
      prop: "status_txt"
    },
    {
      label: "提交时间",
      prop: "create_time",
      minWidth: 180
    },
    {
      label: "审核时间",
      prop: "confirm_time",
      minWidth: 180
    },
    {
      label: "拒绝原因",
      prop: "refuse_reason"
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
    const { data } = await updateRoomList(toRaw(form));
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
      title: `资料审核不通过`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          room_id: row?.room_id ?? "",
          refuse_reason: row?.refuse_reason ?? ""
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
          message(`您拒绝了房间资料审核id = ${curData.id}的这条数据`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`您拒绝房间资料审核失败, ${data.message}`, {
            type: "error"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            updateRoomInfoRefuse(curData).then(data => {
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

  function pass(row) {
    updateRoomInfoPass(row).then(data => {
      if (data.success) {
        message(`通过成功`, {
          type: "success"
        });
        onSearch(); // 刷新表格数据
      } else {
        message(`操作失败:` + data.message, {
          type: "error"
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
    handleSizeChange,
    handleCurrentChange,
    pass
  };
}
