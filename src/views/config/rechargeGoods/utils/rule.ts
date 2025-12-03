import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  name: [{ required: true, message: "名称不可为空", trigger: "blur" }],
  price: [{ required: true, message: "价格不可为空", trigger: "blur" }],
  num: [{ required: true, message: "数量不可为空", trigger: "blur" }],
  three_goods_id: [
    { required: true, message: "google|apple id不可为空", trigger: "blur" }
  ]
});
