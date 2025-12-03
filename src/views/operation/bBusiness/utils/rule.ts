import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  uid: [{ required: true, message: "uid不可为空", trigger: "blur" }],
});
