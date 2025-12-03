<script setup lang="ts">
import { onMounted, ref } from "vue";
import { AnchorLevels, FormProps } from "./utils/types";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { getAnchorLevel } from "@/views/operation/anchor/utils/api";
import { getAgents } from "@/views/operation/agent/utils/api";
import type { UploadFile } from "element-plus";
import { message } from "@/utils/message";
import { COUNTRY_OPTIONS } from "@/utils/country";
import ApiSelect from "@/components/Custom/ApiSelect.vue";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    uid: 0,
    uuid: "",
    avatar: "",
    avatar_data: null,
    nickname: "",
    sign: "",
    agent_uid: 0,
    country_code: "0",
    level: 0
  })
});

const ruleFormRef = ref();
const newFormInline = ref(props.formInline);

function getRef() {
  return ruleFormRef.value;
}

const anchorLevels = ref<Array<AnchorLevels>>([]);
// 获取房间类型
function initAnchorLevels() {
  getAnchorLevel().then(data => {
    anchorLevels.value = data.data;
    console.log(anchorLevels.value);
  });
}

onMounted(() => {
  initAnchorLevels();
});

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
  newFormInline.value.avatar_data = file.raw;

  // 创建预览URL（使用 .value 访问）
  newFormInline.value.avatar = URL.createObjectURL(file.raw);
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
          label="主播头像"
          prop="avatar"
          :rules="[{ required: true, message: '主播头像不能为空' }]"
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
        <el-form-item label="uuid" prop="uuid">
          <el-input v-model="newFormInline.uuid" readonly />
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
            filterable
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
        <el-form-item label="代理" prop="agent_uid">
          <ApiSelect
            v-model="newFormInline.agent_uid"
            :request="getAgents"
            label-field="label"
            value-field="value"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="自我介绍" prop="sign">
          <el-input
            v-model="newFormInline.sign"
            placeholder="请输入自我介绍"
            type="textarea"
            minrows="4"
            maxrows="8"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="主播等级" prop="level">
          <el-select
            v-model="newFormInline.level"
            placeholder="请选择财富等级"
            class="w-full"
            clearable
          >
            <el-option
              v-for="item in anchorLevels"
              :key="item.value"
              :label="item.label"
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
