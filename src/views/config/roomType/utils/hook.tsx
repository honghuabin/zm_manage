import { h, onMounted, reactive, ref, toRaw } from "vue";
import { usePublicHooks } from "@/views/system/hooks";
import {
  roomTypeList,
  updateRoomType,
  addRoomType,
  changeRoomTypeStatus
} from "./api";
import type { FormItemProps } from "./types";
import { addDialog } from "@/components/ReDialog/index";
import { deviceDetection } from "@pureadmin/utils";
import editForm from "../form.vue";
import { message } from "@/utils/message";
import type { PaginationProps } from "@pureadmin/table";
import { handleStatusChange } from "@/utils/tools";

export function getRoomType() {
  const form = reactive({
    page: 1,
    pageSize: 20
  });
  const formRef = ref();
  const dataList = ref([]);
  const loading = ref(true);
  const { switchStyle } = usePublicHooks();
  const switchLoadMap = ref({});
  const pagination = reactive<PaginationProps>({
    total: 0,
    pageSize: 10,
    currentPage: 1,
    background: true
  });

  const columns: TableColumnList = [
    {
      label: "id",
      prop: "id"
    },
    {
      label: "房间类型",
      prop: "name"
    },
    {
      label: "状态",
      prop: "status",
      minWidth: 100,
      cellRenderer: scope => (
        <el-switch
          size={scope.props.size === "small" ? "small" : "default"}
          loading={switchLoadMap.value[scope.index]?.loading}
          v-model={scope.row.status}
          active-value={1}
          inactive-value={2}
          active-text="启用"
          inactive-text="禁用"
          inline-prompt
          style={switchStyle.value}
          onChange={() => onChange(scope as any)}
        />
      )
    },
    {
      label: "操作",
      fixed: "right",
      width: 210,
      slot: "operation"
    }
  ];

  async function onSearch() {
    loading.value = true;
    const { data } = await roomTypeList(toRaw(form));
    dataList.value = data.list;
    pagination.total = data.total;
    pagination.pageSize = data.pageSize;
    pagination.currentPage = data.currentPage;

    setTimeout(() => {
      loading.value = false;
    }, 500);
  }

  function openDialog(title = "新增", row?: FormItemProps) {
    addDialog({
      title: `${title}房间类型`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          name: row?.name ?? ""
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
        const curData: FormItemProps = options.props
          .formInline as FormItemProps;

        function chores() {
          message(`您${title}了房间类型`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }

        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            if (title === "新增") {
              addRoomType(curData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  message(data.message, { type: "error" });
                }
              });
            } else {
              updateRoomType(curData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  message(data.message, { type: "error" });
                }
              });
            }
          }
        });
      }
    });
  }

  function onChange({ row, index }) {
    handleStatusChange({
      perm: "roomType:changeStatus:btn", // 权限标识
      row, // 当前行数据
      index, // 索引
      switchLoadMap, // 加载状态映射
      apiFunc: changeRoomTypeStatus, // API函数（如 changeRoomTypeStatus(row)）
      statusMap: {
        active: 1, // 激活状态值
        inactive: 2, // 非激活状态值
        activeText: "启用", // 激活文本
        inactiveText: "禁用" // 非激活文本
      },
      refreshFunc: onSearch, // 刷新列表的函数
      nameKey: "name" // 行数据中名称字段（可选，默认'name'）
    });
  }

  onMounted(() => {
    onSearch();
  });

  return {
    loading,
    columns,
    dataList,
    pagination,
    onSearch,
    openDialog
  };
}
