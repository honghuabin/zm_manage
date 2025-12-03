import type { OptionsType } from "@/components/ReSegmented";

const agents: Array<OptionsType> = [
  {
    label: "LX",
    value: 1
  }
];

const show_in_room: Array<OptionsType> = [
  {
    label: "在房间展示",
    value: 1
  },
  {
    label: "不在房间展示",
    value: 0
  }
];

const status: Array<OptionsType> = [
  {
    label: "启用",
    value: 0
  },
  {
    label: "禁用",
    value: 1
  }
];

export { agents, show_in_room, status };
