import type { OptionsType } from "@/components/ReSegmented";

const types: Array<OptionsType> = [
  {
    label: "普通礼物",
    value: 1,
    icon: "info"
  },
  {
    label: "幸运礼物",
    value: 2,
    icon: "warning"
  },
  {
    label: "贵族礼物",
    value: 3,
    icon: "danger"
  },
  {
    label: "其他礼物",
    value: 4,
    icon: "info"
  },
  {
    label: "特效礼物",
    value: 5,
    icon: "success"
  },
  {
    label: "十二星座",
    value: 6,
    icon: "success"
  },
  {
    label: "动态礼物",
    value: 7,
    icon: "success"
  }
];

const floating_screen = [
  {
    label: "不飘屏",
    value: 0,
    type: "info"
  },
  {
    label: "浅绿",
    value: 1,
    type: "primary"
  },
  {
    label: "屎绿",
    value: 2,
    type: "success"
  },
  {
    label: "蓝色",
    value: 3,
    type: "warning"
  },
  {
    label: "浅蓝",
    value: 4,
    type: "danger"
  }
];

export { types, floating_screen };
