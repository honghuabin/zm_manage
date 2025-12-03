import Create from "./form/create.vue";
import Set from "./form/set.vue";

export const list = [
  {
    key: "create",
    content: "用户创建房间要求",
    title: "创建房间",
    component: Create
  },
  {
    key: "type",
    content: "房间设置",
    title: "房间设置",
    component: Set
  }
];
