<script setup lang="ts">
import { ref } from "vue";
import { FormProps } from "./utils/types";
import ReCol from "@/components/ReCol";
import { createFormRules } from "./utils/rule";
import { receiveMethod, types } from "@/views/operation/agent/utils/enums";
import { COUNTRY_OPTIONS } from "@/utils/country";
import UserAutocomplete from "@/components/Custom/UserAutocomplete.vue";
import { getAdmins, getBDs } from "@/api/public";
import ApiSelect from "@/components/Custom/ApiSelect.vue";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    uid: "",
    nickname: "",
    admin_uid: "",
    bd_uid: "",
    type: "",
    receive_method: 1,
    receive_account: "",
    receive_name: "",
    code: "",
    country_code: "",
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
    :rules="createFormRules(newFormInline)"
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
            placeholder="请输入昵称"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="所属admin" prop="admin_uid">
          <ApiSelect
            v-model="newFormInline.admin_uid"
            :request="getAdmins"
            label-field="label"
            value-field="value"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="所属BD" prop="bd_uid">
          <ApiSelect
            v-model="newFormInline.bd_uid"
            :request="getBDs"
            label-field="label"
            value-field="value"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="国家" prop="country_code">
          <el-select
            v-model="newFormInline.country_code"
            placeholder="请选择国家"
            class="w-full"
            clearable
          >
            <el-option
              v-for="item in COUNTRY_OPTIONS"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="类型" prop="type">
          <el-select
            v-model="newFormInline.type"
            placeholder="请选择类型"
            class="w-full"
            clearable
          >
            <el-option
              v-for="item in types"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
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
              :label="item.label"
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
