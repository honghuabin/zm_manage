import { h, onMounted, reactive, ref, toRaw } from "vue";
import { usePublicHooks } from "@/views/system/hooks";
import {
  addGift,
  updateGift,
  getGiftList,
  delGift,
  changeGiftStatus
} from "./api";
import type { FormItemProps } from "./types";
import { addDialog } from "@/components/ReDialog/index";
import { deviceDetection } from "@pureadmin/utils";
import editForm from "../form.vue";
import { message } from "@/utils/message";
import type { PaginationProps } from "@pureadmin/table";
import { handleStatusChange } from "@/utils/tools";
import { types, floating_screen } from "./enums";

export function useGift() {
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
    // {
    //   label: "礼物icon",
    //   prop: "icon",
    //   cellRenderer: ({ row }) => {
    //     if (row.icon) {
    //       return (
    //         <el-image
    //           fit="fill"
    //           preview-teleported={true}
    //           src={row.icon || ""}
    //           preview-src-list={Array.of(row.icon || "")}
    //           class="w-[20px] h-[20px]"
    //         />
    //       );
    //     } else {
    //       return "";
    //     }
    //   },
    //   minWidth: 50
    // },
    {
      label: "礼物图片",
      prop: "pic",
      cellRenderer: ({ row }) => {
        if (row.pic) {
          return (
            <el-image
              fit="fill"
              preview-teleported={true}
              src={row.pic || ""}
              preview-src-list={Array.of(row.pic || "")}
              class="w-[50px] h-[50px]"
            />
          );
        } else {
          return "";
        }
      },
      minWidth: 90
    },
    // {
    //   label: "礼物动画",
    //   prop: "svg",
    //   cellRenderer: ({ row }) => {
    //     if (row.svg) {
    //       return (
    //         <el-image
    //           fit="fill"
    //           preview-teleported={true}
    //           src={row.svg || ""}
    //           preview-src-list={Array.of(row.svg || "")}
    //           class="w-[50px] h-[50px]"
    //         />
    //       );
    //     } else {
    //       return "";
    //     }
    //   },
    //   minWidth: 90
    // },
    {
      label: "礼物名称",
      prop: "name",
      minWidth: 70
    },
    {
      label: "礼物价格",
      prop: "price",
      minWidth: 100
    },
    {
      label: "特效",
      minWidth: 70,
      cellRenderer: ({ row }) => {
        let txt = "无";
        let type = "info";
        if (row.svg) {
          txt = "有";
          type = "primary";
        }
        return <el-tag type={type}>{txt}</el-tag>;
      }
    },
    {
      label: "飘屏样式",
      prop: "floating_screen_id",
      minWidth: 100,
      cellRenderer: ({ row }) => {
        const typeItem = floating_screen.find(
          item => item.value === row.floating_screen_id
        );
        const label = typeItem?.label || row.floating_screen_id; // 找不到则显示原始值
        const type = typeItem?.type || "info";
        return <el-tag type={type}>{label}</el-tag>;
      }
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
    const { data } = await getGiftList(toRaw(form));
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
      title: `${title}礼物`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          // icon: row?.icon ?? "",
          pic: row?.pic ?? "",
          svg: row?.svg ?? "",
          name: row?.name ?? "",
          price: row?.price ?? 0,
          status: row?.status ?? 1,
          type: row?.type ?? 1,
          floating_screen_id: row?.floating_screen_id ?? 0,
          image: null,
          // icon_image: null,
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
          message(`您${title}了礼物`, {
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
            formData.append("name", curData.name.toString());
            formData.append("price", curData.price.toString());
            formData.append("status", curData.status.toString());
            formData.append("type", curData.type.toString());
            formData.append(
              "floating_screen_id",
              curData.floating_screen_id.toString()
            );

            // 处理图片：如果有新图片上传则使用，否则使用原URL
            if (curData.image) {
              formData.append("image", curData.image);
            } else if (curData.pic) {
              formData.append("pic", curData.pic);
            }

            // 处理icon
            // if (curData.icon_image) {
            //   formData.append("icon_image", curData.icon_image);
            // } else if (curData.icon) {
            //   formData.append("icon", curData.icon);
            // }

            // 处理svg
            if (curData.svg_image) {
              formData.append("svg_image", curData.svg_image);
            } else if (curData.svg) {
              formData.append("svg", curData.svg);
            }

            if (title === "新增") {
              addGift(formData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  message(data.message, { type: "error" });
                }
              });
            } else {
              updateGift(formData).then(data => {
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
      perm: "gift:changeStatus:btn", // 权限标识
      row, // 当前行数据
      index, // 索引
      switchLoadMap, // 加载状态映射
      apiFunc: changeGiftStatus, // API函数（如 changeGoodsStatus(row)）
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
    delGift({ id: row.id }).then(() => {
      message(`您删除了礼物 - ${row.name}这条数据`, { type: "success" });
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
    /** 新增、修改礼物 */
    openDialog,
    /** 删除礼物 */
    handleDelete
  };
}
