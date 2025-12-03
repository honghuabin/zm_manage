interface FormItemProps {
  id: number;
  type: number;
  uid: string;
  change_diamond_num: number;
  remark: string;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
