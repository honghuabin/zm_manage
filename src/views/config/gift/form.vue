<script setup lang="ts">
import { ref } from "vue";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { FormProps } from "./utils/types";
import { usePublicHooks } from "../../system/hooks";
import { message } from "@/utils/message";
import type { UploadFile } from "element-plus";
import { floating_screen, types } from "./utils/enums";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    name: "",
    // icon: "",
    svg: "",
    pic: "",
    price: 0,
    type: 1,
    status: 1,
    floating_screen_id: 1,
    image: null,
    // icon_image: null,
    svg_image: null
  })
});

const ruleFormRef = ref();
const { switchStyle } = usePublicHooks();
const newFormInline = ref(props.formInline);

function getRef() {
  return ruleFormRef.value;
}

const picChange = (file: UploadFile) => {
  handleImageChange(1, file);
};

// const iconChange = (file: UploadFile) => {
//   handleImageChange(2, file);
// };

const svgChange = (file: UploadFile) => {
  if (!file.raw) return;

  newFormInline.value.svg_image = file.raw;
  // 创建预览URL（使用 .value 访问）
  newFormInline.value.svg = URL.createObjectURL(file.raw);
};

// 处理图片选择
const handleImageChange = (type, file: UploadFile) => {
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

  if (type == 1) {
    // 存储文件对象（使用 .value 访问）
    newFormInline.value.image = file.raw;
    // 创建预览URL（使用 .value 访问）
    newFormInline.value.pic = URL.createObjectURL(file.raw);
  } else if (type == 2) {
    // 存储文件对象（使用 .value 访问）
    // newFormInline.value.icon_image = file.raw;
    // 创建预览URL（使用 .value 访问）
    // newFormInline.value.icon = URL.createObjectURL(file.raw);
  } else {
    // 存储文件对象（使用 .value 访问）
    newFormInline.value.svg_image = file.raw;
    // 创建预览URL（使用 .value 访问）
    newFormInline.value.svg = URL.createObjectURL(file.raw);
  }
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
      <!--      <re-col>-->
      <!--        <el-form-item label="礼物icon" prop="icon">-->
      <!--          <el-upload-->
      <!--            class="pure-upload"-->
      <!--            action="#"-->
      <!--            :auto-upload="false"-->
      <!--            :show-file-list="false"-->
      <!--            :on-change="iconChange"-->
      <!--          >-->
      <!--            <div class="preview-container">-->
      <!--              <img-->
      <!--                v-if="newFormInline.icon"-->
      <!--                :src="newFormInline.icon"-->
      <!--                class="preview-image"-->
      <!--                style="display: block"-->
      <!--              />-->
      <!--              <div v-else class="preview-placeholder">-->
      <!--                <i class="el-icon-plus" />-->
      <!--                <p>点击上传图片</p>-->
      <!--                <p class="el-upload__tip">支持 JPG/PNG 格式，大小不超过 5MB</p>-->
      <!--              </div>-->
      <!--            </div>-->
      <!--          </el-upload>-->
      <!--        </el-form-item>-->
      <!--      </re-col>-->
      <re-col>
        <el-form-item label="礼物图片" prop="pic">
          <el-upload
            class="pure-upload"
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="picChange"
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
        <el-form-item label="礼物动画" prop="svg">
          <el-upload
            class="pure-upload"
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="svgChange"
          >
            <div class="preview-container">
              <img
                v-if="newFormInline.svg"
                :src="newFormInline.svg"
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
        <el-form-item label="礼物名称" prop="name">
          <el-input
            v-model="newFormInline.name"
            clearable
            placeholder="请输入礼物名称"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="礼物价格" prop="price">
          <el-input
            v-model="newFormInline.price"
            clearable
            placeholder="请输入礼物价格"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="礼物分类" prop="type">
          <el-select
            v-model="newFormInline.type"
            placeholder="请选择礼物分类"
            class="w-full"
            clearable
          >
            <el-option
              v-for="(item, index) in types"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="是否飘屏" prop="floating_screen_id">
          <el-select
            v-model="newFormInline.floating_screen_id"
            placeholder="是否飘屏"
            class="w-full"
            clearable
          >
            <el-option
              v-for="(item, index) in floating_screen"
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
  min-height: 120px;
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
  max-height: 120px;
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
