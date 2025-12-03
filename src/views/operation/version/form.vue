<script setup lang="ts">
import { ref } from "vue";
import { FormProps } from "./utils/types";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import {
  updates,
  games,
  types,
  rooms,
  status,
  google_login,
  facebook_login,
  account_login
} from "./utils/enums";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    version: "",
    content: "",
    update: 0,
    type: 1,
    game: 0,
    room: 0,
    status: 0,
    facebook_login: 0,
    google_login: 0,
    account_login: 0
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
      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="设备类型" prop="type" label-width="120">
          <el-select v-model="newFormInline.type" placeholder="请选择">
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
        <el-form-item label="版本号" prop="version" label-width="120">
          <el-input
            v-model="newFormInline.version"
            placeholder="请输入版本号"
          />
        </el-form-item>
      </re-col>
      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="强制更新" prop="update" label-width="120">
          <el-select v-model="newFormInline.update" placeholder="请选择">
            <el-option
              v-for="item in updates"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="游戏" prop="game" label-width="120">
          <el-select v-model="newFormInline.game" placeholder="请选择">
            <el-option
              v-for="item in games"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="语聊房" prop="room" label-width="120">
          <el-select v-model="newFormInline.room" placeholder="请选择">
            <el-option
              v-for="item in rooms"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item
          label="facebook登录"
          prop="facebook_login"
          label-width="120"
        >
          <el-select
            v-model="newFormInline.facebook_login"
            placeholder="请选择"
          >
            <el-option
              v-for="item in facebook_login"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="google登录" prop="google_login" label-width="120">
          <el-select v-model="newFormInline.google_login" placeholder="请选择">
            <el-option
              v-for="item in google_login"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item
          label="账号密码登录"
          prop="account_login"
          label-width="120"
        >
          <el-select v-model="newFormInline.account_login" placeholder="请选择">
            <el-option
              v-for="item in account_login"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col :value="12" :xs="24" :sm="24">
        <el-form-item label="状态" prop="status" label-width="120">
          <el-select v-model="newFormInline.status" placeholder="请选择">
            <el-option
              v-for="item in status"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="版本说明" prop="content">
          <el-input
            v-model="newFormInline.content"
            placeholder="请输入版本说明"
            type="textarea"
            :autosize="{ minRows: 5, maxRows: 20 }"
          />
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>
