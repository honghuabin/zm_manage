interface FormItemProps {
  uid: string;
  nickname: string;
  type: string;
  remark: string;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
