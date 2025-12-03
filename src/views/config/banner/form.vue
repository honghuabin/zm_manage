<script setup lang="ts">
import { ref } from "vue";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { FormProps } from "./utils/types";
import { usePublicHooks } from "../../system/hooks";
import { actTypes, types } from "./utils/enums";
import { message } from "@/utils/message";
import type { UploadFile } from "element-plus";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    url: "",
    type: 1,
    act_type: 1,
    params: "",
    href: "",
    status: 1,
    image: null
  })
});

const ruleFormRef = ref();
const { switchStyle } = usePublicHooks();
const newFormInline = ref(props.formInline);

function getRef() {
  return ruleFormRef.value;
}

// 处理图片选择
const handleImageChange = (file: UploadFile) => {
  console.log(file);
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
  newFormInline.value.url = URL.createObjectURL(file.raw);
};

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
          label="banner"
          prop="url"
          :rules="[{ required: true, message: 'banner图不能为空' }]"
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
                v-if="newFormInline.url"
                :src="newFormInline.url"
                class="preview-image"
                style="display: block"
                alt=""/>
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
        <el-form-item label="位置" prop="type">
          <el-select v-model="newFormInline.type" placeholder="请选择">
            <el-option
              v-for="item in types"
              :key="item.value"
              :label="item.label.toString()"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="跳转地址" prop="href">
          <el-input
            v-model="newFormInline.href"
            clearable
            placeholder="请输入跳转地址"
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="事件" prop="act_type">
          <el-select v-model="newFormInline.act_type" placeholder="请选择">
            <el-option
              v-for="item in actTypes"
              :key="item.value"
              :label="item.label.toString()"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="事件参数" prop="params">
          <el-input
            v-model="newFormInline.params"
            clearable
            placeholder="请输入事件参数"
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="状态" prop="status">
          <el-switch
            v-model="newFormInline.status"
            inline-prompt
            :active-value="1"
            :inactive-value="0"
            active-text="启用"
            inactive-text="停用"
            :style="switchStyle"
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
  min-height: 130px;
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
  max-height: 100px;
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
