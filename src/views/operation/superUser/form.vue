<script setup lang="ts">
import { ref } from "vue";
import { FormProps } from "./utils/types";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { receiveMethod } from "@/views/operation/superUser/utils/enums";
import UserAutocomplete from "@/components/Custom/UserAutocomplete.vue";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    uid: "",
    nickname: "",
    receive_method: 1,
    receive_account: "",
    receive_name: "",
    title: "新增"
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
          <UserAutocomplete
            v-model="newFormInline.uid"
            :disabled="newFormInline.title != '新增'"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="昵称" prop="nickname">
          <el-input
            v-model="newFormInline.nickname"
            clearable
            placeholder="请输入admin昵称"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="收款方式" prop="receive_method">
          <el-select
            v-model="newFormInline.receive_method"
            placeholder="请选择收款方式"
            class="w-full"
            clearable
          >
            <el-option
              v-for="(item, index) in receiveMethod"
              :key="index"
              :label="item.label.toString()"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="收款账号" prop="receive_account">
          <el-input
            v-model="newFormInline.receive_account"
            clearable
            placeholder="请输入收款账号"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="收款姓名" prop="receive_name">
          <el-input
            v-model="newFormInline.receive_name"
            clearable
            placeholder="请输入收款姓名"
          />
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>
