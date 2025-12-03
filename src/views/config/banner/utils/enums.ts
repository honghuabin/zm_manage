import type { OptionsType } from "@/components/ReSegmented";

const types: Array<OptionsType> = [
  {
    label: "首页-关注",
    value: 1
  },
  {
    label: "首页-推荐",
    value: 2
  },
  {
    label: "首页-游戏",
    value: 3
  }
];

const actTypes: Array<OptionsType> = [
  {
    label: "跳转到房间",
    value: 1
  },
  {
    label: "跳转到指定页",
    value: 2
  },
  {
    label: "应用内打开链接",
    value: 3
  },
  {
    label: "应用外打开链接",
    value: 4
  }
];

export { types, actTypes };
