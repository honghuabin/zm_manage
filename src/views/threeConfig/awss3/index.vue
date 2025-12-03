<script setup lang="ts">
import { awsS3 } from "./utils/hook";
import "plus-pro-components/es/components/form/style/css";
import { PlusForm } from "plus-pro-components";

defineOptions({
  name: "AwsS3Config"
});

let { form, columns, handleReset, handleSubmit } = awsS3();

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
      <span class="font-medium">AWS S3配置</span>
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
