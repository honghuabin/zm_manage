interface FormItemProps {
  id: number; // id
  uid: string; // 代理id
  nickname: string; // 代理名称
  receive_method: string; // 方式
  receive_account: string; // 账号
  receive_name: string; // 名称
  create_time: string; // 申请花时间
  status: number; // 房间状态
  confirm_time: string; // 审核时间
  confirm_uid: number; // 审核人id
  confirm_name: string; // 审核人
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
