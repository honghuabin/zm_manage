interface FormItemProps {
  id: number;
  name: string;
  price: number;
  discounted_price: number;
  discounted: number;
  num: number;
  day_num: number;
  power_rate: number;
  status: number;
  three_goods_id: string;
  type: number;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
