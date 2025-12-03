interface FormItemProps {
  uid: string;
  nickname: string;
  admin_uid: string;
  receive_method: number;
  receive_account: string;
  receive_name: string;
  title: string;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
