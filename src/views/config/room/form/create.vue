<script setup lang="ts">
import { createRoomConfig } from "./utils/hook";
import "plus-pro-components/es/components/form/style/css";
import { PlusForm } from "plus-pro-components";

let { form, columns, handleReset, handleSubmit } = createRoomConfig();

const rules = {
  user_wealth_level: [
    {
      required: true,
      message: "请输入用户创建房间财富等级要求",
      trigger: "blur" // 失焦时触发验证
    },
    {
      validator: (rule, value, callback) => {
        if (value === null || value === undefined) {
          return callback(new Error("请输入数值"));
        }
        if (value < 0) {
          return callback(new Error("数值必须大于等于0"));
        }
        callback();
      },
      trigger: "blur"
    }
  ]
};
</script>

<template>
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
</template>
