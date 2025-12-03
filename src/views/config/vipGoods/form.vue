<script setup lang="ts">
import { ref } from "vue";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { FormProps } from "./utils/types";
import { usePublicHooks } from "../../system/hooks";
import { types } from "./utils/enums";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    name: "",
    price: 0,
    discounted_price: 0,
    discounted: 0,
    type: 1,
    num: 0,
    day_num: 0,
    status: 1,
    three_goods_id: "",
    power_rate: 0
  })
});

const ruleFormRef = ref();
const { switchStyle } = usePublicHooks();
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
    <el-row>
      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="名称" prop="name" label-width="120">
          <el-input
            v-model="newFormInline.name"
            clearable
            placeholder="请输入名称"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="状态" prop="status" label-width="140">
          <el-switch
            v-model="newFormInline.status"
            inline-prompt
            :active-value="1"
            :inactive-value="2"
            active-text="启用"
            inactive-text="禁用"
            :style="switchStyle"
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="价格" prop="price" label-width="120">
          <el-input
            v-model="newFormInline.price"
            clearable
            placeholder="请输入价格"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="折扣价" prop="discounted_price" label-width="140">
          <el-input
            v-model="newFormInline.discounted_price"
            clearable
            placeholder="请输入折扣价"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="折扣" prop="discounted" label-width="120">
          <el-input
            v-model="newFormInline.discounted"
            clearable
            placeholder="请输入折扣"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item
          label="动态|视频解锁折扣"
          prop="power_rate"
          label-width="140"
        >
          <el-input
            v-model="newFormInline.power_rate"
            clearable
            placeholder="请输入动态|视频解锁折扣"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="可得钻石数量" prop="num" label-width="120">
          <el-input
            v-model="newFormInline.num"
            clearable
            placeholder="请输入可得钻石数量"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="每日领取钻石数量" prop="day_num" label-width="140">
          <el-input
            v-model="newFormInline.day_num"
            clearable
            placeholder="请输入每日领取钻石数量"
            input-number
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="分类" prop="type" label-width="120">
          <el-select
            v-model="newFormInline.type"
            placeholder="请选择分类"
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

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item
          label="googleid|appleid"
          prop="three_goods_id"
          label-width="140"
        >
          <el-input
            v-model="newFormInline.three_goods_id"
            clearable
            placeholder="请输入google|apple商品id"
            input-number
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
