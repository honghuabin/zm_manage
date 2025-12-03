<!-- src/views/user/components/UserAlbum.vue -->
<script setup lang="ts">
import { ref, onMounted, h, toRaw } from "vue";
import { ElMessageBox } from "element-plus";
import { message } from "@/utils/message";
import { Delete, Plus } from "@element-plus/icons-vue";
import { addDialog } from "@/components/ReDialog";
import AlbumUpload from "./AlbumUpload.vue";
import { getPhotos, delPhoto } from "@/views/operation/anchor/utils/api"; // 引入上面的上传组件

// 接收 userId
const props = defineProps<{ userId: number; type: number }>();

const loading = ref(false);
const dataList = ref<any[]>([]);

// 1. 获取该用户的图片列表
const getList = async () => {
  loading.value = true;
  const { data } = await getPhotos({ uid: props.userId, type: props.type });
  dataList.value = data.list;
  loading.value = false;
  console.log("正在获取用户ID:", props.userId, "的相册");
};

// 2. 删除图片
const handleDelete = (item: any) => {
  ElMessageBox.confirm("确定删除这张图片吗?", "提示", { type: "warning" })
    .then(async () => {
      delPhoto({ id: item.id, uid: props.userId, type: props.type })
        .then(data => {
          if (data?.success) {
            message("删除成功", { type: "success" });
            getList(); // 刷新当前的相册列表
          } else {
            message(data?.message, { type: "error" });
          }
        })
        .finally(() => {});
    })
    .catch(() => {});
};

// 3. 打开上传弹窗 (嵌套弹窗核心)
const openUploadDialog = () => {
  const formRef = ref();

  addDialog({
    title: "上传新图片",
    width: "400px",
    contentRenderer: () =>
      h(AlbumUpload, {
        ref: formRef,
        userId: props.userId, // 将 userId 传递给上传组件
        type: props.type // 将 type 传递给上传组件
      }),
    sureBtnLoading: true,
    beforeSure: (done, { options }) => {
      const formInstance = formRef.value;

      formInstance
        .handleSubmit()
        .then(() => {
          message("上传成功", { type: "success" });
          done(); // 关闭上传弹窗
          getList(); // 刷新当前的相册列表
        })
        .finally(() => {});
    }
  });
};

onMounted(() => {
  getList();
});
</script>

<template>
  <div v-loading="loading" class="album-wrapper">
    <div v-if="dataList.length > 0 || !loading" class="album-grid">
      <!-- 图片列表 -->
      <div v-for="(item, index) in dataList" :key="item.id" class="photo-card">
        <el-image
          :src="item.url"
          :preview-src-list="dataList.map(v => v.url)"
          :initial-index="index"
          fit="cover"
          class="photo-img"
        />
        <div class="mask">
          <div class="del-btn" @click.stop="handleDelete(item)">
            <el-icon><Delete /></el-icon>
          </div>
        </div>
      </div>

      <!-- 添加按钮 (放在网格最后) -->
      <div class="photo-card add-card" @click="openUploadDialog">
        <el-icon size="24"><Plus /></el-icon>
        <span style="font-size: 12px; margin-top: 5px">上传</span>
      </div>
    </div>

    <div v-else class="empty-state">
      暂无图片，点击右侧上传
      <el-button type="primary" size="small" @click="openUploadDialog"
        >上传</el-button
      >
    </div>
  </div>
</template>

<style scoped lang="scss">
.album-wrapper {
  /* 限制高度，超出滚动，防止弹窗撑爆屏幕 */
  max-height: 60vh;
  overflow-y: auto;
  padding: 10px;
}

.album-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 15px;
}

.photo-card {
  position: relative;
  aspect-ratio: 1/1;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #eee;

  .photo-img {
    width: 100%;
    height: 100%;
    display: block;
  }

  .mask {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none; /* 让点击穿透到 el-image */
  }

  &:hover .mask {
    opacity: 1;
  }
}

.del-btn {
  pointer-events: auto; /* 恢复点击 */
  color: #fff;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  padding: 8px;
  &:hover {
    background: #f56c6c;
  }
}

.add-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  border: 1px dashed #ccc;
  color: #999;

  &:hover {
    border-color: var(--el-color-primary);
    color: var(--el-color-primary);
  }
}

.empty-state {
  text-align: center;
  color: #999;
  padding: 40px 0;
}
</style>
