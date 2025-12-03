interface FormItemProps {
  id: number;
  pic: string;
  name: string;
  price: number;
  effective_days: number;
  status: number;
  type: number;
  svg: string;
  desc: string;
  image: null;
  loading: boolean;
  svg_image: null;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
