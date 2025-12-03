import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  coins: [{ required: true, message: "coins不可为空", trigger: "blur" }],
  base_salary: [
    { required: true, message: "基本工资不可为空", trigger: "blur" }
  ],
  agent_salary: [
    { required: true, message: "代理工资不可为空", trigger: "blur" }
  ]
});
