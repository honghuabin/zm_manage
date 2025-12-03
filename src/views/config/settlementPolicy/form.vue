<script setup lang="ts">
import { ref } from "vue";
import { FormProps } from "./utils/types";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    coins: 0,
    base_salary: 0,
    limit_time: 0,
    time_reward: 0,
    agent_salary: 0,
    anchor_salary: 0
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
        <el-form-item label="主播coins" label-width="130" prop="coins">
          <el-input
            v-model="newFormInline.coins"
            clearable
            placeholder="请输入coins"
            type="number"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item
          label="主播基础工资($)"
          label-width="130"
          prop="base_salary"
        >
          <el-input
            v-model="newFormInline.base_salary"
            clearable
            placeholder="请输入基础工资"
            type="number"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item
          label="主播时长要求(H)"
          label-width="130"
          prop="limit_time"
        >
          <el-input
            v-model="newFormInline.limit_time"
            clearable
            placeholder="请输入时长要求"
            type="number"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item
          label="主播时长奖励($)"
          label-width="130"
          prop="time_reward"
        >
          <el-input
            v-model="newFormInline.time_reward"
            clearable
            placeholder="请输入时长奖励"
            type="number"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="代理工资($)" label-width="130" prop="agent_salary">
          <el-input
            v-model="newFormInline.agent_salary"
            clearable
            placeholder="请输入代理工资"
            type="number"
          />
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>
