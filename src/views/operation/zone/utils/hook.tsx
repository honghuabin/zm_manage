import { onMounted, reactive, ref, toRaw } from "vue";
import type { PaginationProps } from "@pureadmin/table";
import { zoneList, delZone } from "@/views/operation/zone/utils/api";
import { message } from "@/utils/message";

export function getZone() {
  // 定义查询分页
  const form = reactive({
    uid: "",
    zone_id: "",
    date: "",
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

  // 列表显示数据
  const columns: TableColumnList = [
    {
      label: "动态id",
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
      minWidth: 500,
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
          <div>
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
                  <div key={index} class="w-[50px] h-[50px]">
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
                return <span>未知文件</span>;
              }
            })}
          </div>
        );
      }
    },
    {
      label: "内容",
      prop: "content"
    },
    {
      label: "点赞数",
      prop: "praise_num"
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
      label: "操作",
      fixed: "right",
      slot: "operation"
    }
  ];

  // 查询
  async function onSearch() {
    loading.value = true;
    const { data } = await zoneList(toRaw(form));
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

  const resetForm = formEl => {
    if (!formEl) return;
    formEl.resetFields();
    form.pageSize = pagination.pageSize;
    form.page = 1;
    onSearch();
  };

  function del(row) {
    delZone(row).then(data => {
      if (data.success) {
        message(`删除成功`, {
          type: "success"
        });
        onSearch(); // 刷新表格数据
      } else {
        message(`删除失败:` + data.message, {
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
    onSearch,
    handleSizeChange,
    handleCurrentChange,
    del,
    resetForm
  };
}
