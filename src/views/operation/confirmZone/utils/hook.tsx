import { h, onMounted, reactive, ref, toRaw } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { addDialog } from "@/components/ReDialog";
import {
  confirmZoneList,
  confirmZonePass,
  confirmZoneRefuse
} from "@/views/operation/confirmZone/utils/api";
import { deviceDetection } from "@pureadmin/utils";
import { message } from "@/utils/message";
import type { Result } from "@/api/utils";
import editForm from "../form.vue";
import type { FormItemProps } from "./types";
import {delZone} from "@/views/operation/zone/utils/api";

export function getConfirmZone() {
  // 定义查询分页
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

  // 定义列表内容
  const dataList = ref([]);
  // 定义一个load动画
  const loading = ref(true);
  // 定义form表单
  const formRef = ref();

  // 列表显示数据
  const columns: TableColumnList = [
    {
      label: "ID",
      prop: "id"
    },
    {
      label: "uid",
      prop: "uid"
    },
    {
      label: "uuid",
      prop: "uuid"
    },
    {
      label: "昵称",
      prop: "nickname"
    },
    {
      label: "身份",
      prop: "role"
    },
    {
      label: "图片/视频",
      prop: "source",
      cellRenderer: ({ row }) => {
        // 确保 image 是数组（兼容单文件情况）
        const mediaList = Array.isArray(row.source)
          ? row.source
          : row.source
            ? [row.source]
            : [];

        // 过滤空值
        const validMedia = mediaList.filter(item => item && item.trim());

        if (validMedia.length === 0) {
          return <span>无媒体文件</span>;
        }

        // 循环渲染媒体文件
        return (
          <div class="media-container">
            {validMedia.map((item, index) => {
              // 判断文件类型（图片/视频）
              const isImage = /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(item);
              const isVideo = /\.(mp4|webm|ogg|mov)$/i.test(item);

              if (isImage) {
                // 图片渲染
                return (
                  <el-image
                    key={index}
                    fit="fill"
                    preview-teleported={true}
                    src={item}
                    preview-src-list={[item]}
                    class="w-[50px] h-[50px]"
                    style="margin: 3px;"
                  />
                );
              } else if (isVideo) {
                // 视频渲染
                return (
                  <div key={index} class="media-item video-item">
                    <video
                      src={item}
                      controls
                      class="w-full h-full object-contain"
                      title={`视频 ${index + 1}`}
                    />
                  </div>
                );
              } else {
                // 未知类型
                return (
                  <div key={index} class="media-item unknown-item">
                    <span>未知文件</span>
                  </div>
                );
              }
            })}
          </div>
        );
      },
      minWidth: 500 // 增加宽度以容纳多个媒体
    },
    {
      label: "内容",
      prop: "content"
    },
    {
      label: "状态",
      prop: "status",
      hide: true
    },
    {
      label: "状态",
      prop: "status_txt"
    },
    {
      label: "发布时间",
      prop: "create_time",
      minWidth: 180
    },
    {
      label: "审核时间",
      prop: "confirm_time",
      minWidth: 180
    },
    {
      label: "拒绝原因",
      prop: "refuse_reason"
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
    const { data } = await confirmZoneList(toRaw(form));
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
  function openDialog(row?: FormItemProps) {
    addDialog({
      title: `动态审核不通过`,
      props: {
        formInline: {
          id: row?.id ?? 0,
          refuse_reason: row?.refuse_reason ?? ""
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
          message(`您不通过动态id = ${curData.id}的这条数据`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        function fail(data?: Result) {
          message(`您不通过动态失败, ${data.message}`, {
            type: "error"
          });
        }
        FormRef.validate(valid => {
          if (valid) {
            console.log("curData", curData);
            confirmZoneRefuse(curData).then(data => {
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

  const resetForm = formEl => {
    if (!formEl) return;
    formEl.resetFields();
    form.pageSize = pagination.pageSize;
    form.page = 1;
    onSearch();
  };

  function pass(row) {
    confirmZonePass(row).then(data => {
      if (data.success) {
        message(`通过成功`, {
          type: "success"
        });
        onSearch(); // 刷新表格数据
      } else {
        message(`操作失败:` + data.message, {
          type: "error"
        });
      }
    });
  }

  return {
    form,
    loading,
    dataList,
    pagination,
    columns,
    openDialog,
    onSearch,
    resetForm,
    handleSizeChange,
    handleCurrentChange,
    pass
  };
}
