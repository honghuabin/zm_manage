import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  level: [
    { required: true, message: "等级不可为空", trigger: "blur" },
    {
      pattern: /^[0-9]+(\.[0-9]+)?$/,
      message: "价格必须为数字",
      trigger: "blur"
    }
  ],
  price: [
    { required: true, message: "价格不可为空", trigger: "blur" },
    {
      pattern: /^[0-9]+(\.[0-9]+)?$/,
      message: "价格必须为数字",
      trigger: "blur"
    }
  ]
});
