import type { OptionsType } from "@/components/ReSegmented";

const onlineStatus: Array<OptionsType> = [
  {
    label: "离线",
    value: 0
  },
  {
    label: "空闲",
    value: 1
  },
  {
    label: "通话中",
    value: 2
  },
  {
    label: "直播中",
    value: 3
  },
  {
    label: "语聊中",
    value: 4
  }
];

const status: Array<OptionsType> = [
  {
    label: "正常",
    value: 0,
    icon: "success"
  },
  {
    label: "封禁",
    value: 1,
    icon: "danger"
  }
];

const regType: Array<OptionsType> = [
  {
    label: "游客",
    value: 1
  },
  {
    label: "google",
    value: 2
  },
  {
    label: "facebook",
    value: 2
  }
];

const deviceType: Array<OptionsType> = [
  {
    label: "adnroid",
    value: 1
  },
  {
    label: "ios",
    value: 2
  }
];

const gender: Array<OptionsType> = [
  {
    label: "男",
    value: 1,
    icon: "primary"
  },
  {
    label: "女",
    value: 2,
    icon: "warning"
  }
];

export { onlineStatus, status, regType, deviceType, gender };
