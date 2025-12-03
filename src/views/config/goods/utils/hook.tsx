import { h, onMounted, reactive, ref, toRaw } from "vue";
import { usePublicHooks } from "@/views/system/hooks";
import {
  addGoods,
  updateGoods,
  getGoodsList,
  delGoods,
  changeGoodsStatus
} from "./api";
import type { FormItemProps } from "./types";
import { addDialog } from "@/components/ReDialog";
import { deviceDetection } from "@pureadmin/utils";
import editForm from "../form.vue";
import { message } from "@/utils/message";
import type { PaginationProps } from "@pureadmin/table";
import { handleStatusChange } from "@/utils/tools";
import { types } from "./enums";

export function useGoods() {
  const form = reactive({
    id: "",
    type: "",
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
      label: "分类",
      prop: "type",
      minWidth: "80px",
      cellRenderer: ({ row }) => {
        const typeItem = types.find(item => item.value === row.type);
        const label = typeItem?.label || row.type; // 找不到则显示原始值
        const tag_type = typeItem?.icon || "";
        if (tag_type) {
          return <el-tag type={tag_type}>{label}</el-tag>;
        }
        return <el-tag>{label}</el-tag>;
      }
    },
    {
      label: "商品图片",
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
      minWidth: 120
    },
    {
      label: "商品动图",
      prop: "svg",
      cellRenderer: ({ row }) => {
        if (row.svg) {
          return (
            <el-image
              fit="fill"
              preview-teleported={true}
              src={row.svg || ""}
              preview-src-list={Array.of(row.svg || "")}
              class="w-[200px] h-[50px]"
            />
          );
        } else {
          return "";
        }
      },
      minWidth: 120
    },
    {
      label: "商品名称",
      prop: "name",
      minWidth: 70
    },
    {
      label: "商品价格",
      prop: "price",
      minWidth: 100
    },
    {
      label: "备注",
      prop: "desc",
      minWidth: 120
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
          inactive-text="已禁用"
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
    const { data } = await getGoodsList(toRaw(form));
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
      title: `${title}商品`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          pic: row?.pic ?? "",
          name: row?.name ?? "",
          price: row?.price ?? 0,
          effective_days: row?.effective_days ?? 30,
          status: row?.status ?? 1,
          type: row?.type ?? 1,
          svg: row?.svg ?? "",
          desc: row?.desc ?? "",
          loading: false,
          image: null,
          svg_image: null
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
          message(`您${title}了商品`, {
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
            formData.append("name", curData.name);
            formData.append("price", curData.price.toString());
            formData.append(
              "effective_days",
              curData.effective_days.toString()
            );
            formData.append("status", curData.status.toString());
            formData.append("type", curData.type.toString());
            formData.append("desc", curData.desc);

            // 处理图片：如果有新图片上传则使用，否则使用原URL
            if (curData.image) {
              formData.append("image", curData.image);
            } else if (curData.pic) {
              formData.append("pic", curData.pic);
            }

            // 处理图片：如果有新图片上传则使用，否则使用原URL
            if (curData.svg_image) {
              formData.append("svg_image", curData.svg_image);
            } else if (curData.pic) {
              formData.append("svg", curData.svg);
            }

            if (title === "新增") {
              addGoods(formData).then(data => {
                curData.loading = false;
                if (data.success) {
                  chores();
                } else {
                  message(data.message, { type: "error" });
                }
              });
            } else {
              updateGoods(formData).then(data => {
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
      perm: "goods:changeStatus:btn", // 权限标识
      row, // 当前行数据
      index, // 索引
      switchLoadMap, // 加载状态映射
      apiFunc: changeGoodsStatus, // API函数（如 changeGoodsStatus(row)）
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
    delGoods({ id: row.id }).then(() => {
      message(`您删除了商品 - ${row.name}的这条数据`, { type: "success" });
      onSearch();
    });
  }

  onMounted(() => {
    onSearch();
  });

  const resetForm = formEl => {
    if (!formEl) return;
    formEl.resetFields();
    form.id = "";
    form.type = "";
    form.pageSize = pagination.pageSize;
    form.page = 1;
    onSearch();
  };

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

  return {
    form,
    resetForm,
    loading,
    columns,
    dataList,
    pagination,
    /** 搜索 */
    onSearch,
    /** 新增、修改商品 */
    openDialog,
    /** 删除商品 */
    handleDelete,
    handleCurrentChange,
    handleSizeChange
  };
}
