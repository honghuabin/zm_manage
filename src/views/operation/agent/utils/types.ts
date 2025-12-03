interface FormItemProps {
  uid: string;
  nickname: string;
  admin_uid: string;
  bd_uid: string;
  type: string;
  receive_method: number;
  receive_account: string;
  receive_name: string;
  country_code: string;
  title: string;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
