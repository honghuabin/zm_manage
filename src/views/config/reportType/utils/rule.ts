import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  content: [{ required: true, message: "举报文本不可为空", trigger: "blur" }],
  type: [{ required: true, message: "举报类型必选", trigger: "blur" }]
});
