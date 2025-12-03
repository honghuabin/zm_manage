import { h, onMounted, reactive, ref, toRaw } from "vue";
import { message } from "@/utils/message";
import type { Result } from "@/api/utils";
import {
  videoAnchorLevelPriceList,
  addVideoAnchorLevelPrice,
  updateVideoAnchorLevelPrice,
  delVideoAnchorLevelPrice
} from "@/views/config/videoAnchorLevelPrice/utils/api";
import type { PaginationProps } from "@pureadmin/table";
import type { FormItemProps } from "@/views/config/videoAnchorLevelPrice/utils/types";
import { addDialog } from "@/components/ReDialog";
import { deviceDetection } from "@pureadmin/utils";
import editForm from "@/views/config/videoAnchorLevelPrice/form.vue";

export function getVideoAnchorLevelPrice() {
  // 定义查询分页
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

  // 定义列表内容
  const dataList = ref([]);
  // 定义一个load动画
  const loading = ref(true);
  // 定义form表单
  const formRef = ref();

  // 列表显示数据
  const columns: TableColumnList = [
    {
      label: "等级",
      prop: "level"
    },
    {
      label: "通话价格",
      prop: "price"
    },
    {
      label: "操作",
      fixed: "right",
      slot: "operation",
      minWidth: 120
    }
  ];

  // 查询
  async function onSearch() {
    loading.value = true;
    const { data } = await videoAnchorLevelPriceList(toRaw(form));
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

  // 新增或编辑数据
  function openDialog(title = "新增", row?: FormItemProps) {
    addDialog({
      title: `${title}视频主播价格等级`,
      props: {
        formInline: {
          level: row?.level ?? 1,
          price: row?.price ?? 0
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
          message(`您${title}了等级${curData.level}的这条数据`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`您${title}等级${curData.level}失败, ${data.message}`, {
            type: "success"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            // 表单规则校验通过
            if (title === "新增") {
              // 实际开发先调用新增接口，再进行下面操作
              addVideoAnchorLevelPrice(curData).then(data => {
                if (data.success) {
                  chores();
                } else {
                  fail(data);
                }
              });
            } else {
              // 实际开发先调用修改接口，再进行下面操作
              updateVideoAnchorLevelPrice(curData).then(data => {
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

  // 删除
  function handleDelete(row) {
    delVideoAnchorLevelPrice(row).then(data => {
      if (data?.success) {
        message(`您删除了等级为${row.level}的这条数据`, {
          type: "success"
        });
        onSearch();
      } else {
        message(data?.message, { type: "error" });
      }
    });
  }

  return {
    dataList,
    loading,
    columns,
    pagination,
    onSearch,
    openDialog,
    handleDelete,
    handleSizeChange,
    handleCurrentChange
  };
}
