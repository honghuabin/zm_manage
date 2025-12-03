interface FormItemProps {
  id: number; // id
  order_num: string; // 订单编号
  uid: string; // 用户id
  recharge_goods_id: string; // 充值商品id
  price: string; // 价格
  num: string; // 充值商品所得数量
  send_num: string; // 充值商品赠送数量
  extend: string; // 扩展数据
  status: number; // 状态(0待支付、1支付成功、2支付失败、3取消支付)
  create_time: string; // 创建时间
  callback_time: string; // 回调时间
  callback_params: string; // 回调参数(预留)
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
