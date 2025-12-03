import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  nickname: [{ required: true, message: "昵称不可为空", trigger: "blur" }]
});

export const forbiddenFormRules = reactive(<FormRules>{
  type: [{ required: true, message: "封禁类型不可为空", trigger: "blur" }]
});
