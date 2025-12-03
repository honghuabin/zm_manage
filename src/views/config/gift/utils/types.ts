interface FormItemProps {
  id: number;
  // icon: string;
  svg: string;
  pic: string;
  name: string;
  price: number;
  status: number;
  type: number;
  floating_screen_id: number;
  image: null;
  // icon_image: null;
  svg_image: null;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
