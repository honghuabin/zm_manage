<script setup lang="ts">
import { ref } from "vue";
import { FormProps } from "./utils/types";
import ReCol from "@/components/ReCol";
import { formRules } from "./utils/rule";
import { types } from "./utils/enums";
import { getUser } from "@/api/public";

const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: 0,
    uid: "",
    type: 1,
    change_diamond_num: 0,
    remark: ""
  })
});

const ruleFormRef = ref();
const newFormInline = ref(props.formInline);
const nickname = ref();

function getRef() {
  return ruleFormRef.value;
}

/**
 * 查询用户
 * @param queryString
 * @param cb
 */
async function queryUser(queryString: string, cb) {
  if (queryString !== "") {
    const { data } = await getUser({ uid: queryString });
    cb(data);
  }
}

/**
 * 选择查询列表中某一条数据
 * @param item
 */
function handleSelect(item) {
  newFormInline.value.uid = item.id;
}

const showUid = false;

defineExpose({ getRef });
</script>

<template>
  <el-form
    ref="ruleFormRef"
    :model="newFormInline"
    :rules="formRules"
    label-width="82px"
  >
    <el-input
      v-show="showUid"
      v-model="newFormInline.uid"
      placeholder="请输入用户id"
    />
    <el-row :gutter="30">
      <re-col>
        <el-form-item label="uid" prop="uid" label-width="120">
          <el-autocomplete
            v-model="nickname"
            :fetch-suggestions="queryUser"
            :trigger-on-focus="false"
            placeholder="请输入uid"
            @select="handleSelect"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="操作" prop="type" label-width="120">
          <el-select v-model="newFormInline.type" placeholder="请选择">
            <el-option
              v-for="item in types"
              :key="item.value"
              :label="item.label.toString()"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item
          label="变更钻石数量"
          prop="change_diamond_num"
          label-width="120"
        >
          <el-input
            v-model="newFormInline.change_diamond_num"
            placeholder="请输入变更钻石数量"
          />
        </el-form-item>
      </re-col>
      <re-col>
        <el-form-item label="备注" prop="remark" label-width="120">
          <el-input
            v-model="newFormInline.remark"
            placeholder="请输入备注"
            type="textarea"
            :autosize="{ minRows: 5, maxRows: 20 }"
          />
        </el-form-item>
      </re-col>
    </el-row>
  </el-form>
</template>
