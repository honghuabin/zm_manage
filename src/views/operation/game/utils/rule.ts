import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  name: [{ required: true, message: "游戏名称不可为空", trigger: "blur" }],
  path: [{ required: true, message: "游戏地址不可为空", trigger: "blur" }],
});
