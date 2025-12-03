import { onMounted, toRaw, reactive, ref, h, nextTick } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import editForm from "../form.vue";
import sendForm from "../send.vue";
import { updateUser, userList, sendProp, changeStatus } from "./api";
import { addDialog } from "@/components/ReDialog";
import { message } from "@/utils/message";
import type { FormItemProps, SendFormItemProps } from "../utils/types";
import { deviceDetection } from "@pureadmin/utils";
import type { Result } from "@/api/utils";
import { nobleLevel } from "@/utils/userLevel";
import { usePublicHooks } from "@/views/system/hooks";
import { ElMessageBox } from "element-plus";
import { hasPerms } from "@/utils/auth";

export function getUser() {
  // 列表查询条件
  const form = reactive({
    uid: "",
    uuid: "",
    status: "",
    regDate: "",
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

  const { switchStyle } = usePublicHooks();
  const statusLoadMap = ref({});
  const readyMap = ref<Record<number, boolean>>({}); // 用于阻止列表数据初始化时，因为onchange设置了方法，然后val与默认值不一样导致的错误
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
      prop: "id",
      width: "60px"
    },
    {
      label: "uuid",
      prop: "uuid",
      width: "100px"
    },
    {
      label: "国家",
      prop: "country_code",
      width: "100px"
    },
    {
      label: "昵称",
      prop: "nickname",
      minWidth: "120px"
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
      label: "财富等级",
      prop: "wealth_level",
      width: "90px"
    },
    {
      label: "魅力等级",
      prop: "charm_level",
      width: "90px"
    },
    {
      prop: "status",
      hide: true
    },
    {
      label: "用户状态",
      prop: "status",
      width: "120px",
      cellRenderer: scope => (
        <el-switch
          size={scope.props.size === "small" ? "small" : "default"}
          loading={statusLoadMap.value[scope.index]?.loading}
          v-model={scope.row.status}
          active-value={0}
          inactive-value={1}
          active-text="正常"
          inactive-text="封禁"
          inline-prompt
          style={switchStyle.value}
          disabled={!hasPerms("user:changeStatus:btn")}
          onChange={() => onChange(scope as any)}
        />
      )
    },
    {
      prop: "online_status",
      hide: true
    },
    {
      label: "在线状态",
      prop: "online_status_text",
      width: "100px"
    },
    {
      label: "VIP",
      prop: "is_vip",
      width: "65px"
    },
    {
      label: "主播",
      prop: "is_anchor",
      width: "65px"
    },
    {
      label: "贵族等级",
      prop: "noble_level",
      width: "80px",
      cellRenderer: ({ row }) => {
        const typeItem = nobleLevel.find(
          item => item.value === row.noble_level
        );
        const label = typeItem?.label || "-"; // 找不到则显示原始值
        const color = typeItem?.color || "";
        return <el-tag color={color}>{label}</el-tag>;
      }
    },
    {
      label: "余额",
      prop: "diamond",
      width: "120px"
    },
    {
      label: "充值次数",
      prop: "recharge_times",
      width: "80px"
    },
    {
      label: "充值金额",
      prop: "recharge_price",
      width: "120px"
    },
    {
      label: "登录方式",
      prop: "login_type_text",
      width: "100px"
    },
    {
      label: "登录设备",
      prop: "login_system_text",
      width: "100px"
    },
    {
      label: "登录标识",
      prop: "login_key",
      width: "120px"
    },
    {
      label: "注册时间",
      prop: "regist_time",
      width: "160px"
    },
    {
      label: "注册IP",
      prop: "regist_ip",
      width: "120px"
    },
    {
      label: "最后登录时间",
      prop: "last_login_time",
      width: "160px"
    },
    {
      label: "最后IP",
      prop: "last_login_ip",
      width: "120px"
    },
    {
      label: "所在地",
      prop: "last_login_country",
      width: "120px"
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
    const { data } = await userList(toRaw(form));

    // 看给每行数据搞一个事件监听属性，设置为false
    readyMap.value = {};
    data.list.forEach((_, index) => {
      readyMap.value[index] = false; // 初始化时不触发事件
    });

    dataList.value = data.list;
    pagination.total = data.total;
    pagination.pageSize = data.pageSize;
    pagination.currentPage = data.currentPage;

    // 等下一帧让表格渲染完成，再全部打开 ready
    nextTick(() => {
      data.list.forEach((_, index) => {
        readyMap.value[index] = true;
      });
    });

    setTimeout(() => {
      loading.value = false;
    }, 500);
  }

  onMounted(async () => {
    onSearch();
  });

  function onChange({ row, index }) {
    if (!readyMap.value[index]) {
      // 阻止初始化阶段触发
      return;
    }
    ElMessageBox.confirm(
      `确认要<strong>${
        row.status === 1 ? "封禁" : "解封"
      }</strong><strong style='color:var(--el-color-primary)'>${
        row.nickname
      }</strong>用户吗?`,
      "系统提示",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
        dangerouslyUseHTMLString: true,
        draggable: true
      }
    )
      .then(() => {
        statusLoadMap.value[index] = Object.assign(
          {},
          statusLoadMap.value[index],
          {
            loading: true
          }
        );
        changeStatus(row) // 这应该是你的API调用方法
          .then(() => {
            // 3. API成功响应后
            message(`已${row.status === 1 ? "封禁" : "解封"}${row.nickname}`, {
              type: "success"
            });
            // 刷新列表数据
            onSearch();
          })
          .catch(error => {
            // 4. 处理API错误
            message(`操作失败: ${error.message || "未知错误"}`, {
              type: "error"
            });
          })
          .finally(() => {
            // 5. 无论成功或失败都关闭加载状态
            statusLoadMap.value[index] = {
              ...statusLoadMap.value[index],
              loading: false
            };
          });
      })
      .catch(() => {
        row.status === 1 ? (row.status = 2) : (row.status = 1);
      });
  }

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
      title: `修改用户`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          uid: row?.id ?? "",
          avatar: row?.avatar ?? "",
          avatar_data: null,
          nickname: row?.nickname ?? "",
          country_code: row?.country_code ?? "",
          sign: row?.sign ?? "",
          wealth_level: row?.wealth_level ?? 0,
          charm_level: row?.charm_level ?? 0,
          online_status: row?.online_status ?? 0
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
          message(`您修改了${curData.nickname}的这条数据`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`您修改失败, ${data.message}`, {
            type: "error"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);

            const formData = new FormData();
            formData.append("id", curData.id.toString());
            formData.append("nickname", curData.nickname);
            formData.append("sign", curData.sign);
            formData.append("online_status", curData.online_status.toString());
            formData.append("country_code", curData.country_code);
            formData.append("charm_level", curData.charm_level.toString());
            formData.append("wealth_level", curData.wealth_level.toString());

            // 处理图片：如果有新图片上传则使用，否则使用原URL
            if (curData.avatar_data) {
              formData.append("avatar_data", curData.avatar_data);
            }

            updateUser(curData).then(data => {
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

  // 赠送
  function sendDialog(row?: FormItemProps) {
    addDialog({
      title: `赠送`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          nickname: row?.nickname ?? "",
          car_id: "",
          avatar_frame_id: "",
          uuid_id: "",
          noble_level: ""
        }
      },
      width: "40%",
      draggable: true,
      fullscreen: deviceDetection(),
      fullscreenIcon: true,
      closeOnClickModal: false,
      contentRenderer: () => h(sendForm, { ref: formRef, formInline: null }),
      beforeSure: (done, { options }) => {
        const FormRef = formRef.value.getRef();
        const curData = options.props.formInline as SendFormItemProps;
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            sendProp(curData).then(data => {
              if (data.success) {
                message(`赠送${curData.nickname}物品成功`, {
                  type: "success"
                });
                done(); // 关闭弹框
                onSearch();
              } else {
                message(`赠送失败, ${data.message}`, {
                  type: "error"
                });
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
    sendDialog,
    onSearch,
    resetForm,
    handleSizeChange,
    handleCurrentChange
  };
}
