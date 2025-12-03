<script setup lang="ts">
import { shareIncome } from "./utils/hook";
import "plus-pro-components/es/components/form/style/css";
import { PlusForm } from "plus-pro-components";

defineOptions({
  name: "ShareIncoming"
});

let { form, columns, handleReset, handleSubmit } = shareIncome();

const rules = {
  user_get_coins_ratio: [
    {
      required: true,
      message: "请输入用户获取coins比例",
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
        // 限制最多2位小数（可选）
        if (String(value).split(".")[1]?.length > 2) {
          return callback(new Error("最多支持2位小数"));
        }
        callback();
      },
      trigger: "blur"
    }
  ],
  coins_change_diamond_ratio: [
    {
      required: true,
      message: "请输入coins转化钻石比例",
      trigger: "blur"
    },
    {
      validator: (rule, value, callback) => {
        if (value === null || value === undefined) {
          return callback(new Error("请输入数值"));
        }
        if (value < 0) {
          return callback(new Error("数值必须大于等于0"));
        }
        // 限制最多2位小数（可选）
        if (String(value).split(".")[1]?.length > 2) {
          return callback(new Error("最多支持2位小数"));
        }
        callback();
      },
      trigger: "blur"
    }
  ],
  recharge_diamond_ratio: [
    {
      required: true,
      message: "请输入充值金额转钻石比例",
      trigger: "blur"
    },
    {
      validator: (rule, value, callback) => {
        if (value === null || value === undefined) {
          return callback(new Error("请输入数值"));
        }
        if (value < 0) {
          return callback(new Error("数值必须大于等于0"));
        }
        // 限制最多2位小数（可选）
        if (String(value).split(".")[1]?.length > 2) {
          return callback(new Error("最多支持2位小数"));
        }
        callback();
      },
      trigger: "blur"
    }
  ],
  recharge_give_ratio: [
    {
      required: true,
      message: "请输入充值赠送比例",
      trigger: "blur"
    },
    {
      validator: (rule, value, callback) => {
        if (value === null || value === undefined) {
          return callback(new Error("请输入数值"));
        }
        if (value < 0) {
          return callback(new Error("数值必须大于等于0"));
        }
        // 限制最多2位小数（可选）
        if (String(value).split(".")[1]?.length > 2) {
          return callback(new Error("最多支持2位小数"));
        }
        callback();
      },
      trigger: "blur"
    }
  ]
};
</script>

<template>
  <el-card shadow="never" :body-style="{ height: 'calc(100vh - 260px)' }">
    <div class="card-header">
      <span class="font-medium">平台比例配置</span>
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
