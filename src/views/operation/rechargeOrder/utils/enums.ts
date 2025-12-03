import type { OptionsType } from "@/components/ReSegmented";

const status: Array<OptionsType> = [
  {
    label: "待支付",
    value: 0,
    icon: ""
  },
  {
    label: "支付成功",
    value: 1,
    icon: "success"
  },
  {
    label: "支付失败",
    value: 2,
    icon: "danger"
  },
  {
    label: "支付取消",
    value: 2,
    icon: "info"
  }
];

export { status };
