import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  url: [{ required: true, message: "banner图不可为空", trigger: "blur" }],
});
