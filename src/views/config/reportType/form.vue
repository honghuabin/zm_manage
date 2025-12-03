<script setup lang="ts">
import { FormProps } from "@/views/config/reportType/utils/types";
import { ref } from "vue";
import { formRules } from "@/views/config/reportType/utils/rule";
import ReCol from "@/components/ReCol";
import { types } from "@/views/config/reportType/utils/enums";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    content: "",
    type: 1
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
      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="举报文本" prop="content">
          <el-input
            v-model="newFormInline.content"
            clearable
            placeholder="请输入举报文本"
          />
        </el-form-item>
      </re-col>

      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="举报类型" prop="type">
          <el-select v-model="newFormInline.type" placeholder="请选择">
            <el-option
              v-for="item in types"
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
