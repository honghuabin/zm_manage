<template>
  <el-select
    v-model="innerValue"
    placeholder="请选择"
    clearable
    filterable
    style="width: 100%"
  >
    <el-option
      v-for="item in options"
      :key="item[valueField]"
      :label="item[labelField]"
      :value="item[valueField]"
    />
  </el-select>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";

const props = defineProps({
  modelValue: [String, Number],
  request: { type: Function, required: true },
  labelField: { type: String, default: "label" },
  valueField: { type: String, default: "value" },
  treatZeroAsEmpty: { type: Boolean, default: true }
});

const emits = defineEmits(["update:modelValue"]);

const innerValue = ref(props.modelValue);
const options = ref<any[]>([]);

watch(
  () => props.modelValue,
  val => {
    if (props.treatZeroAsEmpty && (val === 0 || val === "")) {
      innerValue.value = undefined; // ⭐ 让下拉框显示 placeholder
    } else {
      innerValue.value = val;
    }
  },
  { immediate: true }
);

watch(innerValue, v => {
  // 选中空值时回传 0
  if (props.treatZeroAsEmpty && v === undefined) {
    emits("update:modelValue", 0);
  } else {
    emits("update:modelValue", v);
  }
});

onMounted(async () => {
  const { data } = await props.request();
  options.value = data; // 请求的数据直接赋值
});
</script>
