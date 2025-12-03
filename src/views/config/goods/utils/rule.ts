import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  // image: [{ required: true, message: "商品图片不可为空", trigger: "blur" }],
  name: [{ required: true, message: "商品名称不可为空", trigger: "blur" }],
  price: [{ required: true, message: "商品价格不可为空", trigger: "blur" }],
  expire_days: [
    { required: true, message: "商品有效天数不可为空", trigger: "blur" }
  ]
});
