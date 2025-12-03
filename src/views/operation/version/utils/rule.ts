import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  version: [{ required: true, message: "版本号不可为空", trigger: "blur" }]
});
