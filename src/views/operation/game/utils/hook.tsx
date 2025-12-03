import { h, onMounted, reactive, ref, toRaw } from "vue";
import { usePublicHooks } from "@/views/system/hooks";
import {
  addGame,
  updateGame,
  getGameList,
  delGame,
  changeGameStatus
} from "./api";
import type { FormItemProps } from "./types";
import { addDialog } from "@/components/ReDialog";
import { deviceDetection } from "@pureadmin/utils";
import editForm from "../form.vue";
import { message } from "@/utils/message";
import type { PaginationProps } from "@pureadmin/table";
import { handleStatusChange } from "@/utils/tools";

export function useGame() {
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
      prop: "id",
      width: 20
    },
    { prop: "agent_id", hide: true },
    { label: "代理商", prop: "agent_text", width: 80 },
    { label: "游戏id", prop: "game_id", minWidth: 80 },
    { label: "游戏名称", prop: "name", minWidth: 120 },
    { label: "游戏备注", prop: "desc", width: 120 },
    { prop: "show_in_room", hide: true },
    { label: "是否房间展示", prop: "show_in_room_text", width: 120 },
    {
      label: "游戏图片",
      prop: "pic",
      cellRenderer: ({ row }) => {
        if (row.pic) {
          return (
            <el-image
              fit="fill"
              preview-teleported={true}
              src={row.pic || ""}
              preview-src-list={Array.of(row.pic || "")}
              class="w-[200px] h-[50px]"
            />
          );
        } else {
          return "";
        }
      },
      minWidth: 80
    },
    {
      label: "地址",
      prop: "path",
      minWidth: 300
    },
    {
      label: "状态",
      prop: "status",
      minWidth: 80,
      cellRenderer: scope => (
        <el-switch
          size={scope.props.size === "small" ? "small" : "default"}
          loading={switchLoadMap.value[scope.index]?.loading}
          v-model={scope.row.status}
          active-value={1}
          inactive-value={0}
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
      minWidth: 150,
      slot: "operation"
    }
  ];

  async function onSearch() {
    loading.value = true;
    const { data } = await getGameList(toRaw(form));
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
      title: `${title}游戏`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          game_id: row?.game_id ?? "",
          name: row?.name ?? "",
          pic: row?.pic ?? "",
          path: row?.path ?? "",
          agent_id: row?.agent_id ?? "",
          show_in_room: row?.show_in_room ?? 0,
          status: row?.status ?? 1,
          desc: row?.desc ?? "",
          loading: false,
          image: null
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
          message(`您${title}了游戏`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }

        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            if (curData.loading) {
              message(`正在处理中、请稍后`, { type: "warning" });
              return;
            }
            // 处理中控制
            curData.loading = true;
            const formData = new FormData();
            formData.append("id", curData.id.toString());
            formData.append("game_id", curData.game_id);
            formData.append("name", curData.name);
            formData.append("desc", curData.desc);
            formData.append("path", curData.path);
            formData.append("agent_id", curData.agent_id.toString());
            formData.append("show_in_room", curData.show_in_room.toString());
            formData.append("status", curData.status.toString());

            // 处理图片：如果有新图片上传则使用，否则使用原URL
            if (curData.image) {
              formData.append("image", curData.image);
            } else if (curData.pic) {
              formData.append("pic", curData.pic);
            }

            if (title === "新增") {
              addGame(formData).then(data => {
                curData.loading = false;
                if (data.success) {
                  chores();
                } else {
                  message(data.message, { type: "error" });
                }
              });
            } else {
              updateGame(formData).then(data => {
                curData.loading = false;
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
      perm: "game:changeStatus:btn", // 权限标识
      row, // 当前行数据
      index, // 索引
      switchLoadMap, // 加载状态映射
      apiFunc: changeGameStatus, // API函数（如 changeGameStatus(row)）
      statusMap: {
        active: 1, // 激活状态值
        inactive: 0, // 非激活状态值
        activeText: "启用", // 激活文本
        inactiveText: "禁用" // 非激活文本
      },
      refreshFunc: onSearch, // 刷新列表的函数
      nameKey: "name" // 行数据中名称字段（可选，默认'name'）
    });
  }

  function handleDelete(row) {
    delGame({ id: row.id }).then(() => {
      message(`您删除了游戏 - ${row.name}的这条数据`, { type: "success" });
      onSearch();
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
    /** 搜索 */
    onSearch,
    /** 新增、修改游戏 */
    openDialog,
    /** 删除游戏 */
    handleDelete
  };
}
