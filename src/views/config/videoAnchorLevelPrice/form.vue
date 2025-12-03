<script setup lang="ts">
import { FormProps } from "@/views/config/videoAnchorLevelPrice/utils/types";
import { ref } from "vue";
import { formRules } from "@/views/config/videoAnchorLevelPrice/utils/rule";
import ReCol from "@/components/ReCol";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    level: 1,
    price: 0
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
        <el-form-item label="等级" prop="level">
          <el-input
            v-model="newFormInline.level"
            clearable
            placeholder="请输入等级"
          />
        </el-form-item>
      </re-col>

      <re-col>
        <el-form-item label="价格" prop="price">
          <el-input
            v-model="newFormInline.price"
            clearable
            placeholder="请输入价格"
          />
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>
