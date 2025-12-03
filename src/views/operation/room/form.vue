<script setup lang="ts">
import { onMounted, ref } from "vue";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { FormItemProps } from "./utils/types";
import { message } from "@/utils/message";
import type { UploadFile } from "element-plus";
import type { RoomTypeItem } from "@/views/config/roomType/utils/types";
import { getRoomTypes } from "@/views/config/roomType/utils/api";

const props = withDefaults(
  defineProps<{
    formInline?: FormItemProps;
  }>(),
  {
    formInline: () => ({
      id: 0,
      rid: "",
      uid: "",
      name: "",
      nickname: "",
      cover: "",
      type: 1,
      introduce: "",
      agent_name: "",
      flowing: 0,
      cost: 0,
      status: 0,
      image: null
    })
  }
);

const ruleFormRef = ref();
const newFormInline = ref(props.formInline);

// 房间类型
const roomTypes = ref<Array<RoomTypeItem>>([]);
// 获取房间类型
function initRoomTypes() {
  getRoomTypes().then(data => {
    roomTypes.value = data.data;
  });
}

function getRef() {
  return ruleFormRef.value;
}

// 处理图片选择
const handleImageChange = (file: UploadFile) => {
  if (!file.raw) return;
  // 检查文件类型和大小
  const isImage = file.raw.type.includes("image/");
  const isLt5M = file.raw.size / 1024 / 1024 < 5;

  if (!isImage) {
    message("只能上传图片文件!", { type: "error" });
    return false;
  }

  if (!isLt5M) {
    message("图片大小不能超过 5MB!", { type: "error" });
    return false;
  }

  console.log(newFormInline.value);

  // 存储文件对象（使用 .value 访问）
  newFormInline.value.image = file.raw;

  // 创建预览URL（使用 .value 访问）
  newFormInline.value.cover = URL.createObjectURL(file.raw);
};

onMounted(() => {
  initRoomTypes();
});

defineExpose({ getRef });
</script>

<template>
  <el-form
    ref="ruleFormRef"
    :model="newFormInline"
    :rules="formRules"
    label-width="82px"
  >
    <el-row :gutter="30">
      <re-col>
        <el-form-item
          label="房间封面"
          prop="cover"
          :rules="[{ required: true, message: '房间封面不能为空' }]"
        >
          <el-upload
            class="pure-upload"
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="handleImageChange"
          >
            <div class="preview-container">
              <img
                v-if="newFormInline.cover"
                :src="newFormInline.cover"
                class="preview-image"
                style="display: block"
              />
              <div v-else class="preview-placeholder">
                <i class="el-icon-plus" />
                <p>点击上传图片</p>
                <p class="el-upload__tip">支持 JPG/PNG 格式，大小不超过 5MB</p>
              </div>
            </div>
          </el-upload>
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="名称" prop="name">
          <el-input
            v-model="newFormInline.name"
            clearable
            placeholder="请输入房间名称"
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="房间类型" prop="type">
          <el-select v-model="newFormInline.type" placeholder="请选择">
            <el-option
              v-for="item in roomTypes"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="介绍" prop="introduce">
          <el-input
            v-model="newFormInline.introduce"
            placeholder="请输入房间介绍"
            type="textarea"
            :autosize="{ minRows: 6, maxRows: 8 }"
            maxlength="56"
            show-word-limit
          />
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>

<style lang="scss" scoped>
.preview-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  border: 2px dashed #dcdfe6;
  border-radius: 8px;
  padding: 20px;
  background: #fafbfc;
  transition: all 0.3s;
}

.preview-container:hover {
  border-color: #409eff;
}

.preview-image {
  max-width: 100%;
  max-height: 250px;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  display: none;
}

.preview-placeholder {
  text-align: center;
  color: #909399;
}

.preview-placeholder i {
  font-size: 60px;
  margin-bottom: 15px;
  color: #c0c4cc;
}
</style>
