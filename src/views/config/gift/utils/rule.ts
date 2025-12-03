import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  image: [{ required: true, message: "礼物图片不可为空", trigger: "blur" }],
  // icon_image: [
  //   { required: true, message: "礼物icon不可为空", trigger: "blur" }
  // ],
  // svg_image: [{ required: true, message: "礼物动画不可为空", trigger: "blur" }],
  name: [{ required: true, message: "礼物名称不可为空", trigger: "blur" }],
  price: [{ required: true, message: "礼物价格不可为空", trigger: "blur" }]
});
