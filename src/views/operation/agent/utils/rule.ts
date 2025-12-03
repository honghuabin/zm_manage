import type { FormRules } from "element-plus";

export function createFormRules(newFormInline: any): FormRules {
  const validateAdminBd = (rule: any, value: any, callback: any) => {
    const { admin_uid, bd_uid } = newFormInline;

    if (!admin_uid && !bd_uid) return callback();
    if (admin_uid && !bd_uid) return callback();
    if (!admin_uid && bd_uid) return callback();

    return callback(new Error("admin_uid 和 bd_uid 不能同时有值"));
  };

  return {
    uid: [{ required: true, message: "uid不可为空", trigger: "blur" }],
    nickname: [{ required: true, message: "昵称不可为空", trigger: "blur" }],
    type: [{ required: true, message: "类型不可为空", trigger: "blur" }],
    country_code: [
      { required: true, message: "国家不可为空", trigger: "blur" }
    ],
    receive_method: [
      { required: true, message: "收款方式不可为空", trigger: "blur" }
    ],
    receive_account: [
      { required: true, message: "收款账号不可为空", trigger: "blur" }
    ],
    receive_name: [
      { required: true, message: "收款姓名不可为空", trigger: "blur" }
    ],
    admin_uid: [{ validator: validateAdminBd, trigger: "change" }],
    bd_uid: [{ validator: validateAdminBd, trigger: "change" }]
  };
}
