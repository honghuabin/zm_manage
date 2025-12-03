interface FormItemProps {
  id: number;
  content: string;
  type: number;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
