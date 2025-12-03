<template>
  <el-autocomplete
    v-model="inputValue"
    :fetch-suggestions="queryUser"
    :trigger-on-focus="false"
    :disabled="disabled"
    placeholder="请输入uid"
    clearable
    @select="handleSelect"
  />
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { getUser } from "@/api/public"; // 你自己的接口

interface UserItem {
  id: number;
  value: string; // 显示 "(1)user1"
}

const props = defineProps<{
  modelValue: number | null; // uid
  disabled?: boolean;
}>();

const emits = defineEmits(["update:modelValue", "select"]);

const inputValue = ref(""); // 用于显示 value "(1)user1"
const isInit = ref(true);

/**
 * 查询用户
 */
async function queryUser(queryString: string, cb) {
  if (!queryString) {
    return cb([]);
  }

  const { data } = await getUser({ uid: queryString });
  cb(data || []);
}

/**
 * 选中后处理
 */
const handleSelect = (item: UserItem) => {
  inputValue.value = item.value; // ★ 显示 "(1)user1"
  emits("update:modelValue", item.id); // ★ 提交 uid
  emits("select", item);
};

/**
 * 回显逻辑（只执行一次）
 */
watch(
  () => props.modelValue,
  async val => {
    if (!val || !isInit.value) return;

    const { data } = await getUser({ uid: val });
    if (data?.length > 0) {
      inputValue.value = data[0].value; // ★ 回显 "(1)user1"
    }

    isInit.value = false;
  },
  { immediate: true }
);
</script>
