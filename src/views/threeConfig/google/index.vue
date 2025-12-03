<script setup lang="ts">
import { googleConfig } from "./utils/hook";
import "plus-pro-components/es/components/form/style/css";
import { PlusForm } from "plus-pro-components";

defineOptions({
  name: "GoogleConfig"
});

let { form, columns, handleReset, handleSubmit } = googleConfig();

const rules = {
  client_id: [
    {
      required: true,
      message: "请输入client_id"
    }
  ],
  package_name: [
    {
      required: true,
      message: "请输入包名"
    }
  ]
};
</script>

<template>
  <el-card shadow="never" :body-style="{ height: 'calc(100vh - 260px)' }">
    <div class="card-header">
      <span class="font-medium">Google配置</span>
    </div>
    <PlusForm
      v-model="form"
      class="w-[450px] m-auto"
      :columns="columns"
      :rules="rules"
      label-position="right"
      submit-text="保存"
      reset-text="重置"
      footer-align="center"
      @submit="handleSubmit"
      @reset="handleReset"
    />
  </el-card>
</template>
