interface FormItemProps {
  uid: string;
  nickname: string;
  admin_uid: string;
  bd_uid: string;
  has_deposit: number;
  back_deposit: number;
  title: string;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
