import { onMounted, toRaw, reactive, ref, h } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import editForm from "../form.vue";
import forbiddenForm from "../forbidden.vue";
import UserAlbum from "../components/UserAlbum.vue";
import {
  updateAnchor,
  anchorList,
  forbiddenAnchor,
  unForbiddenAnchor
} from "./api";
import { addDialog } from "@/components/ReDialog";
import { message } from "@/utils/message";
import type { FormItemProps } from "../utils/types";
import { deviceDetection } from "@pureadmin/utils";
import type { Result } from "@/api/utils";
import { COUNTRY_OPTIONS } from "@/utils/country";
import { status, gender } from "@/views/operation/user/utils/enums";

export function getAnchor() {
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
      width: "80px"
    },
    {
      label: "uuid",
      prop: "uuid",
      width: "80px"
    },
    {
      label: "头像",
      prop: "avatar",
      cellRenderer: ({ row }) => (
        <el-image
          fit="fill"
          preview-teleported={true}
          src={row.avatar || ""}
          preview-src-list={Array.of(row.avatar || "")}
          class="listImage"
        />
      ),
      width: "65px"
    },
    {
      label: "昵称",
      prop: "nickname"
    },
    {
      label: "性别",
      prop: "gender",
      width: "60px",
      cellRenderer: ({ row }) => {
        const typeItem = gender.find(item => item.value === row.gender);
        const label = typeItem?.label || row.gender; // 找不到则显示原始值
        const type = typeItem?.icon || "";
        if (type) {
          return <el-tag type={type}>{label}</el-tag>;
        }
        return <el-tag type="info">{label}</el-tag>;
      }
    },
    { hide: true, prop: "agent_uid" },
    {
      label: "类型",
      prop: "type_text",
      width: "100px"
    },
    {
      label: "等级",
      prop: "level",
      width: "60px"
    },
    {
      label: "所属代理",
      prop: "agent_nickname",
      width: "120px"
    },
    {
      label: "签名",
      prop: "sign"
    },
    {
      label: "国家",
      prop: "country_code",
      width: "150px",
      cellRenderer: ({ row }) => {
        const typeItem = COUNTRY_OPTIONS.find(
          item => item.value === row.country_code
        );
        return typeItem?.label || row.country_code;
      }
    },
    { hide: true, prop: "online_status" },
    {
      label: "在线状态",
      prop: "online_status_text",
      width: "80px"
    },
    {
      label: "状态",
      prop: "status",
      width: "80px",
      cellRenderer: ({ row }) => {
        const typeItem = status.find(item => item.value === row.status);
        const label = typeItem?.label || row.status; // 找不到则显示原始值
        const type = typeItem?.icon || "";
        if (type) {
          return <el-tag type={type}>{label}</el-tag>;
        }
        return <el-tag>{label}</el-tag>;
      }
    },
    {
      label: "钻石",
      prop: "diamond",
      width: "80px"
    },
    {
      label: "coins",
      prop: "coins",
      width: "80px"
    },
    {
      label: "累计coins",
      prop: "total_coins",
      width: "100px"
    },
    {
      label: "房间",
      prop: "room_id",
      width: "80px",
      cellRenderer: ({ row }) => {
        const label = row.room_id ? "有" : "无"; // 找不到则显示原始值
        const tag_type = row.room_id ? "primary" : "info";
        return <el-tag type={tag_type}>{label}</el-tag>;
      }
    },
    {
      label: "封禁至",
      prop: "forbidden_end_time",
      width: "180px"
    },
    {
      label: "操作",
      fixed: "right",
      width: "300px",
      slot: "operation"
    }
  ];

  // 查询
  async function onSearch() {
    loading.value = true;
    const { data } = await anchorList(toRaw(form));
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
      title: title + `主播`,
      top: "10vh",
      props: {
        formInline: {
          uid: row?.uid ?? 0,
          uuid: row?.uuid ?? "",
          avatar: row?.avatar ?? "",
          nickname: row?.nickname ?? "",
          sign: row?.sign ?? "",
          country_code: row?.country_code ?? "",
          agent_uid: row?.agent_uid ?? "",
          level: row?.level ?? "",
          avatar_data: null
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
            } else {
              updateAnchor(curData).then(data => {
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

  // 处理
  function openForbiddenDialog(row?: FormItemProps) {
    addDialog({
      title: `封禁主播`,
      top: "10vh",
      props: {
        formInline: {
          uid: row?.uid ?? 0,
          nickname: row?.nickname ?? "",
          type: "",
          country_code: ""
        }
      },
      width: "40%",
      draggable: true,
      fullscreen: deviceDetection(),
      fullscreenIcon: true,
      closeOnClickModal: false,
      contentRenderer: () =>
        h(forbiddenForm, { ref: formRef, formInline: null }),
      beforeSure: (done, { options }) => {
        const FormRef = formRef.value.getRef();
        const curData = options.props.formInline as FormItemProps;
        function chores() {
          message(`您封禁了主播${curData.nickname}`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`封禁失败, ${data.message}`, {
            type: "error"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            forbiddenAnchor(curData).then(data => {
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

  function unForbidden(row?: FormItemProps) {
    unForbiddenAnchor(row).then(data => {
      if (data?.success) {
        message(`您解封了主播 ${row.nickname}`, { type: "success" });
        onSearch();
      } else {
        message(data?.message, { type: "error" });
      }
    });
  }

  function handlePublicAlbum(row?: FormItemProps) {
    addDialog({
      title: `${row.nickname}的公开相册`,
      width: "60%",
      draggable: true,
      fullscreen: deviceDetection(),
      fullscreenIcon: true,
      closeOnClickModal: false,
      footerRenderer: () => null,
      contentRenderer: () => h(UserAlbum, { userId: row.uid, type: 1 })
    });
  }

  function handlePrivateAlbum(row?: FormItemProps) {
    addDialog({
      title: `${row.nickname}的私密相册`,
      width: "60%",
      draggable: true,
      fullscreen: deviceDetection(),
      fullscreenIcon: true,
      closeOnClickModal: false,
      footerRenderer: () => null,
      contentRenderer: () => h(UserAlbum, { userId: row.uid, type: 2 })
    });
  }

  // function handleDelete(row) {
  //   delAnchor(row).then(data => {
  //     if (data?.success) {
  //       message(`您删除了主播 ${row.nickname}`, { type: "success" });
  //       onSearch();
  //     } else {
  //       message(data?.message, { type: "error" });
  //     }
  //   });
  // }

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
    openForbiddenDialog,
    unForbidden,
    handlePublicAlbum,
    handlePrivateAlbum,
    onSearch,
    resetForm,
    handleSizeChange,
    handleCurrentChange
  };
}
