import { h, onMounted, reactive, ref, toRaw } from "vue";
import { usePublicHooks } from "@/views/system/hooks";
import {
  addBanner,
  updateBanner,
  getBannerList,
  delBanner,
  changeBannerStatus
} from "@/api/config";
import type { FormItemProps } from "@/views/config/banner/utils/types";
import { addDialog } from "@/components/ReDialog";
import { deviceDetection } from "@pureadmin/utils";
import editForm from "@/views/config/banner/form.vue";
import { message } from "@/utils/message";
import { ElMessageBox } from "element-plus";
import type { PaginationProps } from "@pureadmin/table";
import { types, actTypes } from "@/views/config/banner/utils/enums";

export function useBanner() {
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
      label: "banner",
      prop: "url",
      cellRenderer: ({ row }) => (
        <el-image
          fit="fill"
          preview-teleported={true}
          src={row.url || ""}
          preview-src-list={Array.of(row.url || "")}
          class="w-[200px] h-[50px]"
        />
      ),
      width: 90
    },
    {
      label: "使用地方",
      prop: "type",
      minWidth: 70,
      cellRenderer: ({ row }) => {
        const typeItem = types.find(item => item.value === row.type);
        return typeItem?.label || row.type; // 找不到则显示原始值
      }
    },
    {
      label: "触发操作",
      prop: "act_type",
      minWidth: 70,
      cellRenderer: ({ row }) => {
        const typeItem = actTypes.find(item => item.value === row.act_type);
        return typeItem?.label || row.act_type; // 找不到则显示原始值
      }
    },
    {
      label: "跳转地址",
      prop: "href"
    },
    {
      label: "参数",
      prop: "params",
      minWidth: 70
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
          inactive-value={0}
          active-text="已启用"
          inactive-text="已停用"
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
    const { data } = await getBannerList(toRaw(form));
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
      title: `${title}banner`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          url: row?.url ?? "",
          type: row?.type ?? 1,
          act_type: row?.act_type ?? 1,
          params: row?.params ?? "",
          href: row?.href ?? "",
          status: row?.status ?? 1,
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
          message(`您${title}了banner`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }

        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);

            const formData = new FormData();
            formData.append("id", curData.id.toString());
            formData.append("type", curData.type.toString());
            formData.append("act_type", curData.act_type.toString());
            formData.append("params", curData.params.toString());
            formData.append("status", curData.status.toString());
            formData.append("href", curData.href.toString());

            // 处理图片：如果有新图片上传则使用，否则使用原URL
            if (curData.image) {
              formData.append("image", curData.image);
            } else if (curData.url) {
              formData.append("url", curData.url);
            }

            if (title === "新增") {
              // 实际开发先调用新增接口，再进行下面操作
              // addBanner(curData);
              addBanner(formData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  message(data.message, { type: "error" });
                }
              });
            } else {
              // 实际开发先调用修改接口，再进行下面操作
              // updateBanner(curData);
              updateBanner(formData).then(data => {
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
    ElMessageBox.confirm(
      `确认要<strong>${
        row.status === 0 ? "停用" : "启用"
      }</strong><strong style='color:var(--el-color-primary)'>${
        row.id
      }</strong>吗?`,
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
        switchLoadMap.value[index] = Object.assign(
          {},
          switchLoadMap.value[index],
          {
            loading: true
          }
        );
        changeBannerStatus(row) // 这应该是你的API调用方法
          .then(() => {
            // 3. API成功响应后
            message(`已${row.status === 0 ? "停用" : "启用"}${row.name}`, {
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
            switchLoadMap.value[index] = {
              ...switchLoadMap.value[index],
              loading: false
            };
          });
      })
      .catch(() => {
        row.status === 0 ? (row.status = 1) : (row.status = 0);
      });
  }

  function handleDelete(row) {
    delBanner({ id: row.id }).then(() => {
      message(`您删除了banner，id=${row.id}的这条数据`, { type: "success" });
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
    /** 新增、修改banner */
    openDialog,
    /** 删除banner */
    handleDelete
  };
}
