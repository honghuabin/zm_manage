interface FormItemProps {
  id: number;
  name: string;
  price: number;
  num: number;
  send_num: number;
  status: number;
  type: number;
  desc: string;
  three_goods_id: string;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
