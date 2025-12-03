import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  // uid: [{ required: true, message: "用户不可为空", trigger: "blur" }],
  // type: [{ required: true, message: "操作类型不可为空", trigger: "blur" }],
  // change_diamond_num: [
  //   { required: true, message: "变更钻石数量不可为空不可为空", trigger: "blur" }
  // ]
});
