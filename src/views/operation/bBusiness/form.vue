<script setup lang="ts">
import { ref } from "vue";
import { FormProps } from "./utils/types";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import {
  hasDeposit,
  backDeposit
} from "@/views/operation/bBusiness/utils/enums";
import UserAutocomplete from "@/components/Custom/UserAutocomplete.vue";
import { getAdmins, getBDs } from "@/api/public";
import ApiSelect from "@/components/Custom/ApiSelect.vue";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    uid: "",
    nickname: "",
    admin_uid: "",
    bd_uid: "",
    has_deposit: 0,
    back_deposit: 0,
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
    :rules="formRules"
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
            v-model="newFormInline.admin_uid"
            :request="getBDs"
            label-field="label"
            value-field="value"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="是否押金" prop="has_deposit">
          <el-select
            v-model="newFormInline.has_deposit"
            placeholder="请选择是否有押金"
            class="w-full"
            clearable
          >
            <el-option
              v-for="(item, index) in hasDeposit"
              :key="index"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="是否退还押金" prop="back_deposit">
          <el-select
            v-model="newFormInline.back_deposit"
            placeholder="请选择是否退还押金"
            class="w-full"
            clearable
          >
            <el-option
              v-for="(item, index) in backDeposit"
              :key="index"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>
