<!-- src/views/user/components/AlbumUpload.vue -->
<script setup lang="ts">
import { ref } from "vue";
import { message } from "@/utils/message";
import { Plus } from "@element-plus/icons-vue";
import type { UploadFile } from "element-plus";
import { uploadImage } from "@/views/operation/anchor/utils/api";

// 接收父组件传入的 userId
const props = defineProps<{ userId: number; type: number }>();

const uploadRef = ref();
const fileList = ref([]);
const previewUrl = ref("");
const rawFile = ref<File | null>(null);

// 选择文件
const handleChange = (file: UploadFile) => {
  if (file.raw) {
    rawFile.value = file.raw;
    previewUrl.value = URL.createObjectURL(file.raw);
  }
};

// 暴露给 addDialog 的方法
// 父组件点击“确定”时会调用这个方法
const handleSubmit = async () => {
  if (!rawFile.value) {
    message("请选择图片", { type: "warning" });
    return Promise.reject(); // 阻止关闭
  }

  // 模拟上传请求
  const formData = new FormData();
  formData.append("image", rawFile.value);
  formData.append("uid", props.userId.toString());
  formData.append("type", props.type.toString());
  return uploadImage(formData);
};

defineExpose({ handleSubmit });
</script>

<template>
  <div class="upload-container">
    <el-upload
      ref="uploadRef"
      action="#"
      :auto-upload="false"
      :show-file-list="false"
      :on-change="handleChange"
      accept="image/*"
      class="avatar-uploader"
    >
      <img v-if="previewUrl" :src="previewUrl" class="avatar" />
      <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
    </el-upload>
    <p class="tip">正在为用户 ID: {{ userId }} 上传图片</p>
  </div>
</template>

<style scoped>
.upload-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.avatar-uploader {
  border: 1px dashed #dcdfe6;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  width: 178px;
  height: 178px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.avatar-uploader:hover {
  border-color: #409eff;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
}
.avatar {
  width: 178px;
  height: 178px;
  display: block;
  object-fit: cover;
}
.tip {
  margin-top: 10px;
  color: #666;
  font-size: 12px;
}
</style>
