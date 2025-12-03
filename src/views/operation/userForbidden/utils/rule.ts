import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  uid: [{ required: true, message: "用户id不可为空", trigger: "blur" }],
  type: [{ required: true, message: "封禁时长不可为空", trigger: "blur" }]
});
