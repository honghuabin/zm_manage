<script setup lang="ts">
import { ref } from "vue";
import { ForbiddenProps } from "../anchor/utils/types";
import ReCol from "@/components/ReCol";
import { forbiddenFormRules } from "../anchor/utils/rule";
import { forbiddenTime } from "@/views/operation/userForbidden/utils/enums";

const props = withDefaults(defineProps<ForbiddenProps>(), {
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
    :rules="forbiddenFormRules"
    label-width="82px"
  >
    <el-row :gutter="30">
      <re-col>
        <el-form-item label="uid" prop="uid">
          <el-input v-model="newFormInline.uid" readonly />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="newFormInline.nickname" readonly />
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
