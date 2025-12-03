<script setup lang="ts">
import { ref } from "vue";
import { SendFormProps } from "./utils/types";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { nobleLevel } from "@/utils/userLevel";

const props = withDefaults(defineProps<SendFormProps>(), {
  formInline: () => ({
    id: 0,
    nickname: "",
    car_id: "",
    avatar_frame_id: "",
    uuid_id: "",
    noble_level: ""
  })
});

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
        <el-form-item label="用户id" prop="id">
          <el-input v-model="newFormInline.id" readonly />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="用户昵称" prop="nickname">
          <el-input v-model="newFormInline.nickname" readonly />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="赠送贵族" prop="noble_level">
          <el-select
            v-model="newFormInline.noble_level"
            placeholder="请选择贵族等级"
            class="w-full"
            clearable
          >
            <el-option
              v-for="item in nobleLevel"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="座驾" prop="car_id">
          <el-input
            v-model="newFormInline.car_id"
            clearable
            placeholder="请输入座驾商品id"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="头像框" prop="avatar_frame_id">
          <el-input
            v-model="newFormInline.avatar_frame_id"
            clearable
            placeholder="请输入头像框商品id"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="靓号" prop="uuid_id">
          <el-input
            v-model="newFormInline.uuid_id"
            clearable
            placeholder="请输入靓号商品id"
          />
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>
