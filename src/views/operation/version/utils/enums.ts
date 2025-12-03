import type { OptionsType } from "@/components/ReSegmented";

const updates: Array<OptionsType> = [
  {
    label: "关闭",
    value: 0
  },
  {
    label: "开启",
    value: 1
  }
];

const types: Array<OptionsType> = [
  {
    label: "安卓",
    value: 1
  },
  {
    label: "IOS",
    value: 2
  }
];

const games: Array<OptionsType> = [
  {
    label: "关闭",
    value: 0
  },
  {
    label: "开启",
    value: 1
  }
];

const rooms: Array<OptionsType> = [
  {
    label: "关闭",
    value: 0
  },
  {
    label: "开启",
    value: 1
  }
];

const facebook_login: Array<OptionsType> = [
  {
    label: "关闭",
    value: 0
  },
  {
    label: "开启",
    value: 1
  }
];

const google_login: Array<OptionsType> = [
  {
    label: "关闭",
    value: 0
  },
  {
    label: "开启",
    value: 1
  }
];

const account_login: Array<OptionsType> = [
  {
    label: "关闭",
    value: 0
  },
  {
    label: "开启",
    value: 1
  }
];

const status = [
  {
    label: "待审中",
    value: 0,
    type: "primary"
  },
  {
    label: "已发布",
    value: 1,
    type: "success"
  },
  {
    label: "下线",
    value: 2,
    type: "info"
  }
];

export {
  updates,
  types,
  games,
  rooms,
  facebook_login,
  google_login,
  account_login,
  status
};
