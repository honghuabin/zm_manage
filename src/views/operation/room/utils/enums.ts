import type { OptionsType } from "@/components/ReSegmented";

const status: Array<OptionsType> = [
  {
    label: "关闭",
    value: 0,
    icon: "info"
  },
  {
    label: "开启",
    value: 1,
    icon: "success"
  },
  {
    label: "封禁",
    value: 2,
    icon: "danger"
  }
];

const modes: Array<OptionsType> = [
  {
    label: "10麦",
    value: 1
  },
  {
    label: "12麦",
    value: 2
  },
  {
    label: "15麦",
    value: 3
  },
  {
    label: "16麦",
    value: 4
  },
  {
    label: "20麦",
    value: 5
  },
  {
    label: "舞台",
    value: 6
  }
];

export { status, modes };
