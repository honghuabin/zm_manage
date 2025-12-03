<script setup lang="ts">
import { ref, nextTick, onBeforeUnmount, watch } from "vue";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { FormProps } from "./utils/types";
import { usePublicHooks } from "../../system/hooks";
import { message } from "@/utils/message";
import type { UploadFile } from "element-plus";
import { types } from "./utils/enums";
// 引入 Element Plus 的图标
import { Plus } from "@element-plus/icons-vue";
// 引入 SVGA 播放器
import SVGA from "svgaplayerweb";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    name: "",
    pic: "",
    price: 0,
    type: 1,
    effective_days: 30,
    status: 1,
    svg: "",
    desc: "",
    loading: false,
    image: null,
    svg_image: null
  })
});

const ruleFormRef = ref();
const { switchStyle } = usePublicHooks();
const newFormInline = ref(props.formInline);

// --- SVGA 播放逻辑开始 ---

// 获取 DOM 容器引用的 ref
const svgaContainerRef = ref<HTMLElement | null>(null);
// 存储播放器实例，防止重复创建
let svgaPlayer: any = null;
let svgaParser: any = null;

// ==========================================
// 新增：内存清理辅助函数
// ==========================================
const releaseOldUrl = (url: string) => {
  // 只有 blob: 开头的才是我们需要手动释放的本地内存链接
  // http:// 或 https:// 开头的是服务器链接，不需要也不能释放
  if (url && url.startsWith("blob:")) {
    URL.revokeObjectURL(url);
    console.log("已释放旧的内存预览地址:", url);
  }
};

/**
 * 核心方法：加载并播放 SVGA
 * @param url 在线连接 或 本地Blob链接
 */
const playSvga = async (url: string) => {
  if (!url) return;

  // 等待 DOM 渲染（因为 v-if 切换会导致 dom 刚开始不存在）
  await nextTick();

  const container = svgaContainerRef.value;
  if (!container) return;

  // 1. 初始化播放器 (如果尚未初始化)
  if (!svgaPlayer) {
    svgaPlayer = new SVGA.Player(container);
    svgaParser = new SVGA.Parser();
  }

  // 2. 加载资源
  svgaParser.load(
    url,
    (videoItem: any) => {
      svgaPlayer.setVideoItem(videoItem);
      svgaPlayer.startAnimation();
    },
    (err: any) => {
      console.error("SVGA 加载失败:", err);
      // 如果是本地blob有时因为跨域策略或者文件损坏会报错，但在createObjectURL下一般没事
    }
  );
};
// --- SVGA 播放逻辑结束 ---

function getRef() {
  return ruleFormRef.value;
}

// 处理图片选择
const handleSvgaChange = (file: UploadFile) => {
  if (!file.raw) return;

  // 简单校验后缀名
  const fileName = file.name.toLowerCase();
  if (!fileName.endsWith(".svga")) {
    message("请上传 .svga 格式的文件!", { type: "error" });
    return;
  }

  // 1. 【关键步骤】在生成新链接之前，先释放旧的 blob 链接
  // 如果 newFormInline.value.svg 当前存的是上一次选的本地文件，这里会释放它
  // 如果当前存的是服务器回显的 url，releaseOldUrl 内部会忽略，不会报错
  releaseOldUrl(newFormInline.value.svg);

  // 2. 存储文件对象用于提交
  newFormInline.value.svg_image = file.raw;

  // 生成本地预览地址
  // 提示：如果频繁上传，建议 URL.revokeObjectURL 释放旧内存
  const blobUrl = URL.createObjectURL(file.raw);
  newFormInline.value.svg = blobUrl;

  // 立即播放
  playSvga(blobUrl);
};

// 监听数据变化，用于编辑回显的情况
// 如果 props 传入了 svg 链接，组件挂载时需要自动播放
watch(
  () => newFormInline.value.svg,
  newVal => {
    if (newVal) {
      playSvga(newVal);
    }
  },
  { immediate: true }
);

// 组件销毁前清理播放器
onBeforeUnmount(() => {
  if (svgaPlayer) {
    svgaPlayer.stopAnimation();
    svgaPlayer.clear();
    svgaPlayer = null;
  }

  // 释放当前残留的 blob 链接
  releaseOldUrl(newFormInline.value.svg);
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
    v-loading="newFormInline.loading"
    :model="newFormInline"
    :rules="formRules"
    label-width="82px"
  >
    <el-row :gutter="30">
      <re-col>
        <el-form-item label="商品图片" prop="pic">
          <el-upload
            class="pure-upload"
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="handleImageChange"
            accept=".jpg,.jpeg,.png"
          >
            <div class="preview-container">
              <img
                v-if="newFormInline.pic"
                :src="newFormInline.pic"
                class="preview-image"
                alt="预览图"
              />
              <div v-else class="preview-placeholder">
                <el-icon class="uploader-icon"><Plus /></el-icon>
                <p>点击上传图片</p>
                <p class="el-upload__tip">支持 JPG/PNG 格式，大小不超过 5MB</p>
              </div>
            </div>
          </el-upload>
        </el-form-item>
      </re-col>

      <!-- SVGA 动图部分 -->
      <re-col>
        <el-form-item label="商品特效" prop="svg">
          <el-upload
            class="pure-upload"
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="handleSvgaChange"
            accept=".svga"
          >
            <!-- 容器：如果有值，显示 canvas 容器；没值显示上传图标 -->
            <div class="preview-container svga-mode">
              <!--
                1. 使用 v-show 而不是 v-if，为了让 div 始终保留在 DOM 中，
                   方便 Player 绑定（或者配合 nextTick 使用 v-if 也可以）。
                2. 必须设置 ref="svgaContainerRef"
              -->
              <div
                v-if="newFormInline.svg"
                ref="svgaContainerRef"
                class="svga-player"
              />

              <div v-else class="preview-placeholder">
                <el-icon class="uploader-icon"><Plus /></el-icon>
                <p>点击上传 SVGA</p>
              </div>

              <!-- 遮罩层：方便用户重新点击上传 -->
              <div v-if="newFormInline.svg" class="reupload-mask">
                <span>点击更换</span>
              </div>
            </div>
          </el-upload>
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="商品名称" prop="name">
          <el-input
            v-model="newFormInline.name"
            clearable
            placeholder="请输入商品名称"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="商品价格" prop="price">
          <el-input
            v-model="newFormInline.price"
            clearable
            placeholder="请输入商品价格"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="有效天数" prop="effective_days">
          <el-input
            v-model="newFormInline.effective_days"
            clearable
            placeholder="请输入商品有效天数"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="商品分类" prop="type">
          <el-select
            v-model="newFormInline.type"
            placeholder="请选择商品分类"
            class="w-full"
            clearable
          >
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
        <el-form-item label="描述" prop="type">
          <el-input
            v-model="newFormInline.desc"
            placeholder="请输入描述"
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 4 }"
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
            inactive-text="禁用"
            :style="switchStyle"
          />
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>

<style lang="scss" scoped>
.pure-upload {
  width: 100%;

  :deep(.el-upload) {
    width: 100%;
    display: block; /* 确保 upload 组件撑开 */
  }
}

.preview-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%; /* 宽度跟随父级 */
  height: 160px; /* 固定高度，保持美观 */
  border: 1px dashed #dcdfe6;
  border-radius: 6px;
  cursor: pointer;
  overflow: hidden;
  background-color: #fafbfc;
  transition: border-color 0.3s;
  position: relative; /* 为遮罩层做定位 */
}

.svga-mode {
  background-color: #000; /* SVGA 特效通常是光效，黑色背景看得清 */
  height: 160px;
  width: 100%;
}

.svga-player {
  width: 100%;
  height: 100%;
  /* SVGA 库会自动在这里面创建 canvas */
}

/* 遮罩层样式，让用户知道点击可以换图 */
.reupload-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none; /* 让点击事件穿透到 upload 组件 */
}

.preview-image {
  max-width: 100%;
  max-height: 130px;
  object-fit: contain; /* 保持比例缩放，不会变形 */
  display: block; /* 修复之前 display: none 的问题 */
}

/* SVG 可以适当调整内边距，防止贴边 */
.svg-fit {
  padding: 10px;
}

.preview-container:hover .reupload-mask {
  opacity: 1;
}

.preview-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;
  line-height: 1.5;

  .uploader-icon {
    font-size: 28px;
    margin-bottom: 8px;
    color: #8c939d;
  }

  .el-upload__tip {
    font-size: 12px;
    margin-top: 4px;
    color: #c0c4cc;
  }
}
</style>
