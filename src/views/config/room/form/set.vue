<script setup lang="ts">
import { roomConfig } from "./utils/hook";
import "plus-pro-components/es/components/form/style/css";
import { PlusForm } from "plus-pro-components";

let { form, columns, handleReset, handleSubmit } = roomConfig();

const rules = {};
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
