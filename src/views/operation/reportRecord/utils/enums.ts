import type { OptionsType } from "@/components/ReSegmented";

const status: Array<OptionsType> = [
  {
    label: "未处理",
    value: 1
  },
  {
    label: "已处理",
    value: 2
  }
];

const reportObjTypes: Array<OptionsType> = [
  {
    label: "用户",
    value: 1
  },
  {
    label: "语聊房",
    value: 2
  }
];

export { status, reportObjTypes };
