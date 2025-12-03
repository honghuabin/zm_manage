import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  nickname: [{ required: true, message: "昵称不可为空", trigger: "blur" }],
  country_code: [{ required: true, message: "国家不可为空", trigger: "blur" }],
  wealth_level: [
    { required: true, message: "财富等级不可为空", trigger: "blur" }
  ],
  charm_level: [
    { required: true, message: "魅力等级不可为空", trigger: "blur" }
  ],
  online_status: [
    { required: true, message: "在线状态不可为空", trigger: "blur" }
  ]
});
