import type { OptionsType } from "@/components/ReSegmented";

const status: Array<OptionsType> = [
  {
    label: "待处理",
    value: 0,
    icon: "info"
  },
  {
    label: "通过",
    value: 1,
    icon: "success"
  },
  {
    label: "不通过",
    value: 2,
    icon: "danger"
  }
];

const methods: Array<OptionsType> = [
  {
    label: "USTD",
    value: 1,
    icon: "info"
  },
  {
    label: "Paypal",
    value: 2,
    icon: "success"
  },
  {
    label: "payoneer",
    value: 3,
    icon: "danger"
  }
];

export { status, methods };
