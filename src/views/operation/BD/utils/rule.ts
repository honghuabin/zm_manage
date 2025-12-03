import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  uid: [{ required: true, message: "uid不可为空", trigger: "blur" }],
  nickname: [{ required: true, message: "昵称不可为空", trigger: "blur" }],
  receive_method: [
    { required: true, message: "收款方式不可为空", trigger: "blur" }
  ],
  receive_account: [
    { required: true, message: "收款账号不可为空", trigger: "blur" }
  ],
  receive_name: [
    { required: true, message: "收款姓名不可为空", trigger: "blur" }
  ]
});
