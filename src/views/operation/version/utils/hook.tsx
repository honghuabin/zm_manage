import { onMounted, toRaw, reactive, ref, h } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import {
  updates,
  games,
  account_login,
  facebook_login,
  google_login,
  rooms,
  status,
  types
} from "./enums";
import editForm from "../form.vue";
import { addVersion, updateVersion, versionList } from "./api";
import { addDialog } from "@/components/ReDialog";
import { message } from "@/utils/message";
import type { FormItemProps } from "../utils/types";
import { deviceDetection } from "@pureadmin/utils";
import type { Result } from "@/api/utils";

export function getVersion() {
  // 列表查询条件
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
      label: "版本号",
      prop: "version"
    },
    {
      label: "版本说明",
      prop: "content"
    },
    {
      label: "类型",
      prop: "type",
      cellRenderer: ({ row }) => {
        const typeItem = types.find(item => item.value === row.type);
        const label = typeItem?.label || row.type; // 找不到则显示原始值
        return (
          <el-tag type={row.type == 1 ? "success" : "warning"}>{label}</el-tag>
        );
      }
    },
    {
      label: "强制更新",
      prop: "update",
      cellRenderer: ({ row }) => {
        const typeItem = updates.find(item => item.value === row.update);
        const label = typeItem?.label || row.update; // 找不到则显示原始值
        return (
          <el-tag type={row.update == 1 ? "warning" : "success"}>
            {label}
          </el-tag>
        );
      }
    },
    {
      label: "游戏",
      prop: "game",
      cellRenderer: ({ row }) => {
        const typeItem = games.find(item => item.value === row.game);
        const label = typeItem?.label || row.game; // 找不到则显示原始值
        return (
          <el-tag type={row.game == 1 ? "success" : "warning"}>{label}</el-tag>
        );
      }
    },
    {
      label: "语聊房",
      prop: "room",
      cellRenderer: ({ row }) => {
        const typeItem = rooms.find(item => item.value === row.room);
        const label = typeItem?.label || row.room; // 找不到则显示原始值
        return (
          <el-tag type={row.room == 1 ? "success" : "warning"}>{label}</el-tag>
        );
      }
    },
    {
      label: "facebook登录",
      prop: "facebook_login",
      cellRenderer: ({ row }) => {
        const typeItem = facebook_login.find(
          item => item.value === row.facebook_login
        );
        const label = typeItem?.label || row.facebook_login; // 找不到则显示原始值
        return (
          <el-tag type={row.facebook_login == 1 ? "success" : "warning"}>
            {label}
          </el-tag>
        );
      }
    },
    {
      label: "google登录",
      prop: "google_login",
      cellRenderer: ({ row }) => {
        const typeItem = google_login.find(
          item => item.value === row.google_login
        );
        const label = typeItem?.label || row.google_login; // 找不到则显示原始值
        return (
          <el-tag type={row.google_login == 1 ? "success" : "warning"}>
            {label}
          </el-tag>
        );
      }
    },
    {
      label: "账号密码登录",
      prop: "account_login",
      cellRenderer: ({ row }) => {
        const typeItem = account_login.find(
          item => item.value === row.account_login
        );
        const label = typeItem?.label || row.account_login; // 找不到则显示原始值
        return (
          <el-tag type={row.account_login == 1 ? "success" : "warning"}>
            {label}
          </el-tag>
        );
      }
    },
    {
      label: "状态",
      prop: "status",
      cellRenderer: ({ row }) => {
        const typeItem = status.find(item => item.value === row.status);
        const label = typeItem?.label || row.status; // 找不到则显示原始值
        const type = typeItem?.type || "#FFF";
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
    const { data } = await versionList(toRaw(form));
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
      title: title + `版本`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          version: row?.version ?? "",
          update: row?.update ?? 0,
          content: row?.content ?? "",
          type: row?.type ?? 1,
          game: row?.game ?? 0,
          room: row?.room ?? 1,
          status: row?.status ?? 0,
          facebook_login: row?.facebook_login ?? 1,
          google_login: row?.google_login ?? 1,
          account_login: row?.account_login ?? 0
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
          message(`您` + title + `了版本 = ${curData.version}的这条数据`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`您` + title + `版本失败, ${data.message}`, {
            type: "success"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            if (title === "新增") {
              addVersion(curData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  fail(data);
                }
              });
            } else {
              updateVersion(curData).then(data => {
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

  return {
    form,
    loading,
    pagination,
    dataList,
    columns,
    openDialog,
    onSearch,
    handleSizeChange,
    handleCurrentChange
  };
}
