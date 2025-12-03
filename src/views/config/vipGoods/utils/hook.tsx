import { h, onMounted, reactive, ref, toRaw } from "vue";
import { usePublicHooks } from "@/views/system/hooks";
import {
  addVipGoods,
  updateVipGoods,
  getVipGoodsList,
  delVipGoods,
  changeVipGoodsStatus
} from "./api";
import type { FormItemProps } from "./types";
import { addDialog } from "@/components/ReDialog";
import { deviceDetection } from "@pureadmin/utils";
import editForm from "../form.vue";
import { message } from "@/utils/message";
import type { PaginationProps } from "@pureadmin/table";
import { handleStatusChange } from "@/utils/tools";
import { types } from "./enums";

export function useVipGoods() {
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
      label: "名称",
      prop: "name"
    },
    {
      label: "google|apple id",
      prop: "three_goods_id",
      minWidth: 120
    },
    {
      label: "价格",
      prop: "price",
      minWidth: 100
    },
    {
      label: "折扣价",
      prop: "discounted_price",
      minWidth: 100
    },
    {
      label: "折扣",
      prop: "discounted",
      minWidth: 100
    },
    {
      label: "钻石数量",
      prop: "num",
      minWidth: 100
    },
    {
      label: "每日领取",
      prop: "day_num",
      minWidth: 100
    },
    {
      label: "动态|视频解锁折扣",
      prop: "power_rate",
      minWidth: 100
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
    const { data } = await getVipGoodsList(toRaw(form));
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
      title: `${title}VIP商品`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          name: row?.name ?? "",
          price: row?.price ?? 0,
          discounted_price: row?.discounted_price ?? 0,
          discounted: row?.discounted ?? 0,
          num: row?.num ?? 0,
          day_num: row?.day_num ?? 0,
          power_rate: row?.power_rate ?? 0,
          status: row?.status ?? 1,
          type: row?.type ?? 1,
          three_goods_id: row?.three_goods_id ?? ""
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
          message(`您${title}了VIP商品`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }

        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);

            if (title === "新增") {
              addVipGoods(curData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  message(data.message, { type: "error" });
                }
              });
            } else {
              updateVipGoods(curData).then(data => {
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
      perm: "VipGoods:changeStatus:btn", // 权限标识
      row, // 当前行数据
      index, // 索引
      switchLoadMap, // 加载状态映射
      apiFunc: changeVipGoodsStatus, // API函数（如 changeGoodsStatus(row)）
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

  function handleDelete(row) {
    delVipGoods({ id: row.id }).then(() => {
      message(`您删除了VIP商品 - ${row.name}的这条数据`, { type: "success" });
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
    /** 新增、修改充值商品 */
    openDialog,
    /** 删除充值商品 */
    handleDelete
  };
}
