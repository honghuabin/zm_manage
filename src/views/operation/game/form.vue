<script setup lang="ts">
import { ref } from "vue";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { FormProps } from "./utils/types";
import { usePublicHooks } from "../../system/hooks";
import { message } from "@/utils/message";
import type { UploadFile } from "element-plus";
import { agents, show_in_room, status } from "./utils/enums";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    game_id: "",
    name: "",
    pic: "",
    path: "",
    desc: "",
    agent_id: 1,
    show_in_room: 1,
    status: 1,
    loading: false,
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
  newFormInline.value.pic = URL.createObjectURL(file.raw);
};

defineExpose({ getRef });
</script>

<template>
  <el-form
    ref="ruleFormRef"
    :model="newFormInline"
    :rules="formRules"
    label-width="82px"
    v-loading="newFormInline.loading"
  >
    <el-row :gutter="30">
      <re-col>
        <el-form-item label="游戏图标" prop="pic">
          <el-upload
            class="pure-upload"
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="handleImageChange"
          >
            <div class="preview-container">
              <img
                v-if="newFormInline.pic"
                :src="newFormInline.pic"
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
        <el-form-item label="游戏商游戏id" prop="game_id">
          <el-input
            v-model="newFormInline.game_id"
            clearable
            placeholder="请输入游戏商游戏id"
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="游戏名称" prop="name">
          <el-input
            v-model="newFormInline.name"
            clearable
            placeholder="请输入游戏名称"
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="备注" prop="desc">
          <el-input
            v-model="newFormInline.desc"
            clearable
            placeholder="请输入游戏备注，方便自己记忆理解使用"
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="游戏地址" prop="path">
          <el-input
            v-model="newFormInline.path"
            clearable
            placeholder="请输入游戏地址"
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="游戏代理商" prop="agent_id">
          <el-select
            v-model="newFormInline.agent_id"
            placeholder="请选择游戏代理商"
            class="w-full"
            clearable
          >
            <el-option
              v-for="item in agents"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="房间展示" prop="show_in_room">
          <el-select
            v-model="newFormInline.show_in_room"
            placeholder="请选择是否房间展示"
            class="w-full"
            clearable
          >
            <el-option
              v-for="item in show_in_room"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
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
            inactive-text="禁用"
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
