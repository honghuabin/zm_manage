<script setup lang="ts">
import { ref } from "vue";
import { FormProps } from "./utils/types";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { forbiddenTime } from "@/views/operation/userForbidden/utils/enums";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    uid: "",
    nickname: "",
    type: "",
    remark: ""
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
        <el-form-item label="uid" prop="uid">
          <el-input
            v-model="newFormInline.uid"
            clearable
            placeholder="请输入uid"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="封禁时长" prop="type">
          <el-select
            v-model="newFormInline.type"
            placeholder="请选择封禁时长"
            class="w-full"
            clearable
          >
            <el-option
              v-for="item in forbiddenTime"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="newFormInline.remark"
            placeholder="请输入备注"
            type="textarea"
          />
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>
