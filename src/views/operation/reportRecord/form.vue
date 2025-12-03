<script setup lang="ts">
import { ref } from "vue";
import { FormProps } from "./utils/types";
import ReCol from "@/components/ReCol";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    report_uid: 0,
    report_obj_type: 0,
    report_type_id: 0,
    content: "",
    report_obj_id: 0,
    status: 1,
    create_time: 0,
    finish_time: 0,
    finish_uid: 0,
    finish_content: ""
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
  <el-form ref="ruleFormRef" :model="newFormInline" label-width="82px">
    <el-row :gutter="30">
      <re-col>
        <el-form-item label="处理说明" prop="finish_content">
          <el-input
            v-model="newFormInline.finish_content"
            placeholder="请输入处理说明"
            type="textarea"
          />
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>
