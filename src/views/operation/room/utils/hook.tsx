import { onMounted, toRaw, reactive, ref, h } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { status, modes } from "./enums";
import editForm from "../form.vue";
import mutedTable from "../muted/index.vue";
import manageTable from "../manage/index.vue";
import blackTable from "../black/index.vue";
import { updateRoom, roomList, changeRoomStatus } from "./api";
import { getRoomTypes } from "@/views/config/roomType/utils/api";
import type { RoomTypeItem } from "@/views/config/roomType/utils/types";
import { addDialog, type DialogOptions } from "@/components/ReDialog";
import { message } from "@/utils/message";
import type { FormItemProps } from "../utils/types";
import { deviceDetection } from "@pureadmin/utils";
import type { Result } from "@/api/utils";

export function getRoom() {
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
  // 房间类型
  const roomTypes = ref<Array<RoomTypeItem>>([]);
  // 获取房间类型
  function initRoomTypes() {
    getRoomTypes().then(data => {
      roomTypes.value = data.data;
    });
  }
  // 定义每行显示数据
  const columns: TableColumnList = [
    {
      label: "id",
      prop: "id",
      width: "60px"
    },
    {
      label: "房间rid",
      prop: "rid",
      width: "100px"
    },
    {
      label: "房间uuid",
      prop: "uid",
      width: "100px"
    },
    {
      label: "房间消耗",
      prop: "cost",
      width: "80px"
    },
    {
      label: "房主名称",
      prop: "name"
    },
    {
      label: "房主昵称",
      prop: "nickname"
    },
    {
      label: "房间封面",
      prop: "cover",
      cellRenderer: ({ row }) => (
        <el-image
          fit="fill"
          preview-teleported={true}
          src={row.cover || ""}
          preview-src-list={Array.of(row.cover || "")}
          class="listImage"
        />
      ),
      width: 90
    },
    {
      label: "房间介绍",
      prop: "introduce"
    },
    {
      label: "房间类型",
      prop: "type",
      width: "80px",
      cellRenderer: ({ row }) => {
        const typeItem = roomTypes.value.find(item => item.value === row.type);
        return typeItem?.label || row.type; // 找不到则显示原始值
      }
    },
    {
      label: "房间麦数",
      prop: "mode",
      cellRenderer: ({ row }) => {
        const typeItem = modes.find(item => item.value === row.mode);
        return typeItem?.label || row.modes; // 找不到则显示原始值
      },
      width: "80px"
    },
    {
      label: "所属代理",
      prop: "agent_name"
    },
    {
      label: "房间流水",
      prop: "flowing",
      width: "80px"
    },
    {
      label: "房管列表",
      width: "80px",
      cellRenderer: ({ row }) => {
        return (
          <el-button
            class="reset-margin"
            link
            type="primary"
            onclick={() => manageDialog(row)}
          >
            详情
          </el-button>
        );
      }
    },
    {
      label: "踢出列表",
      width: "80px",
      cellRenderer: ({ row }) => {
        return (
          <el-button
            class="reset-margin"
            link
            type="primary"
            onclick={() => blackDialog(row)}
          >
            详情
          </el-button>
        );
      }
    },
    {
      label: "禁言列表",
      width: "80px",
      cellRenderer: ({ row }) => {
        return (
          <el-button
            class="reset-margin"
            link
            type="primary"
            onclick={() => mutedDialog(row)}
          >
            详情
          </el-button>
        );
      }
    },
    {
      label: "状态",
      prop: "status",
      width: "80px",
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
      label: "操作",
      fixed: "right",
      width: "180px",
      slot: "operation"
    }
  ];

  // 查询
  async function onSearch() {
    loading.value = true;
    const { data } = await roomList(toRaw(form));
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
    initRoomTypes();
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
          uid: row?.uid ?? "",
          name: row?.name ?? "",
          cover: row?.cover ?? "",
          introduce: row?.introduce ?? "",
          type: row?.type ?? 0,
          image: null
        }
      },
      width: "40%",
      draggable: true,
      fullscreen: deviceDetection(),
      fullscreenIcon: true,
      closeOnClickModal: false,
      contentRenderer: (context: { options: DialogOptions }) => {
        const { options } = context;
        return h(editForm, {
          ref: formRef,
          formInline: options.props.formInline
        });
      },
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
            } else {
              const formData = new FormData();
              formData.append("id", curData.id.toString());
              formData.append("type", curData.type.toString());
              formData.append("introduce", curData.introduce);
              formData.append("name", curData.name);

              // 处理图片：如果有新图片上传则使用，否则使用原URL
              if (curData.image) {
                formData.append("image", curData.image);
              }
              updateRoom(formData).then(data => {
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

  // 禁言列表
  function mutedDialog(row?: FormItemProps) {
    addDialog({
      title: row.name + `禁言列表`,
      width: "80%",
      top: "10vh",
      draggable: true,
      fullscreen: deviceDetection(),
      fullscreenIcon: true,
      closeOnClickModal: false,
      contentRenderer: () => {
        return h(mutedTable, {
          room_id: row?.id ?? 0
        });
      },
      footerRenderer: () => null
    });
  }

  // 管理列表
  function manageDialog(row?: FormItemProps) {
    addDialog({
      title: row.name + `管理列表`,
      width: "80%",
      top: "10vh",
      draggable: true,
      fullscreen: deviceDetection(),
      fullscreenIcon: true,
      closeOnClickModal: false,
      contentRenderer: () => {
        return h(manageTable, {
          room_id: row?.id ?? 0
        });
      },
      footerRenderer: () => null
    });
  }

  // 踢出列表
  function blackDialog(row?: FormItemProps) {
    addDialog({
      title: row.name + `踢出列表`,
      width: "80%",
      top: "10vh",
      draggable: true,
      fullscreen: deviceDetection(),
      fullscreenIcon: true,
      closeOnClickModal: false,
      contentRenderer: () => {
        return h(blackTable, {
          room_id: row?.id ?? 0
        });
      },
      footerRenderer: () => null
    });
  }

  function onChange(act, status, row) {
    // 改变成要调整的值
    row.status = status;
    changeRoomStatus(row) // 这应该是你的API调用方法
      .then(data => {
        if (data.success) {
          message(`已${act}房间${row.name}`, {
            type: "success"
          });
          // 刷新列表数据
          onSearch();
        } else {
          message(`操作失败: ${data.message || "未知错误"}`, {
            type: "error"
          });
        }
      })
      .catch(error => {
        message(`操作失败: ${error.message || "未知错误"}`, {
          type: "error"
        });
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
    onChange,
    handleSizeChange,
    handleCurrentChange
  };
}
