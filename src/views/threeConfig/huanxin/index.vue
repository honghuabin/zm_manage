<script setup lang="ts">
import { HuanxinConfig } from "./utils/hook";
// https://plus-pro-components.com/components/form.html
import "plus-pro-components/es/components/form/style/css";
import { PlusForm } from "plus-pro-components";

defineOptions({
  name: "HuanxinConfig"
});

let { form, columns, handleReset, handleSubmit } = HuanxinConfig();

const rules = {
  // name: [
  //   {
  //     required: true,
  //     message: "请输入名称"
  //   }
  // ]
};
</script>

<template>
  <el-card shadow="never" :body-style="{ height: 'calc(100vh - 260px)' }">
    <div class="card-header">
      <span class="font-medium">环信配置</span>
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
