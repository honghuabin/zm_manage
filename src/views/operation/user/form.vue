<script setup lang="ts">
import { ref } from "vue";
import { FormProps } from "./utils/types";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { charmLevel, wealthLevel } from "@/utils/userLevel";
import { onlineStatus } from "@/views/operation/user/utils/enums";
import type { UploadFile } from "element-plus";
import { message } from "@/utils/message";
import { COUNTRY_OPTIONS } from "@/utils/country";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    uid: "",
    avatar: "",
    avatar_data: null,
    nickname: "",
    sign: "",
    country_code: "",
    wealth_level: 0,
    charm_level: 0,
    status: 0,
    online_status: 0
  })
});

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
  newFormInline.value.avatar_data = file.raw;

  // 创建预览URL（使用 .value 访问）
  newFormInline.value.avatar = URL.createObjectURL(file.raw);
};

const ruleFormRef = ref();
const newFormInline = ref(props.formInline);

function getRef() {
  return ruleFormRef.value;
}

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
        <el-form-item label="头像" prop="url">
          <el-upload
            class="pure-upload"
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="handleImageChange"
          >
            <div class="preview-container">
              <img
                v-if="newFormInline.avatar"
                :src="newFormInline.avatar"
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
        <el-form-item label="uid" prop="uid">
          <el-input v-model="newFormInline.uid" readonly />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="昵称" prop="nickname">
          <el-input
            v-model="newFormInline.nickname"
            clearable
            placeholder="请输入昵称"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="国家" prop="country_code">
          <el-select
            v-model="newFormInline.country_code"
            placeholder="请选择国家"
            class="w-full"
            clearable
          >
            <el-option
              v-for="item in COUNTRY_OPTIONS"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="签名" prop="sign">
          <el-input
            v-model="newFormInline.sign"
            placeholder="请输入签名"
            type="textarea"
            minrows="4"
            maxrows="8"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="财富等级" prop="wealth_level">
          <el-select
            v-model="newFormInline.wealth_level"
            placeholder="请选择财富等级"
            class="w-full"
            clearable
          >
            <el-option
              v-for="index in wealthLevel"
              :key="index"
              :label="index"
              :value="index"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="魅力等级" prop="charm_level">
          <el-select
            v-model="newFormInline.charm_level"
            placeholder="请选择魅力等级"
            class="w-full"
            clearable
          >
            <el-option
              v-for="index in charmLevel"
              :key="index"
              :label="index"
              :value="index"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="在线状态" prop="online_status">
          <el-select
            v-model="newFormInline.online_status"
            placeholder="请选择在线状态"
            class="w-full"
            clearable
          >
            <el-option
              v-for="item in onlineStatus"
              :key="item.value"
              :label="item.label.toString()"
              :value="item.value"
            />
          </el-select>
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
  min-height: 180px;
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
  max-height: 150px;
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
