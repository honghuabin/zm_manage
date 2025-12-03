interface FormItemProps {
  id: number;
  url: string;
  type: number;
  act_type: number;
  params: string;
  href: string;
  status: number;
  image: null;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
