import { onMounted, reactive } from "vue";
import {
  getCreateRoomConfig,
  saveCreateRoomConfig,
  getRoomConfig,
  saveRoomConfig
} from "./api";
import { message } from "@/utils/message";
import type { PlusColumn } from "plus-pro-components";
import type { createRoomConfigData, roomConfigData } from "./types";
import { hasPerms } from "@/utils/auth";

export function createRoomConfig() {
  const form: createRoomConfigData = reactive({
    user_wealth_level: 0,
    user_is_noble: 1,
    room_manager_num: 10,
    noble_add_room_manager_num: 5,
    room_hot_val: 10
  });

  const columns: PlusColumn[] = [
    {
      label: "用户财富等级",
      labelWidth: 150,
      width: 220,
      prop: "user_wealth_level",
      fieldProps: {
        placeholder: "请输入 用户创建房间财富等级要求"
      },
      valueType: "input-number"
    },
    {
      label: "用户贵族",
      labelWidth: 150,
      width: 220,
      prop: "user_is_noble",
      valueType: "select",
      options: [
        {
          label: "否",
          value: "0",
          color: "red"
        },
        {
          label: "是",
          value: "1",
          color: "blue"
        }
      ]
    },
    {
      label: "房间管理员数量",
      labelWidth: 150,
      width: 220,
      prop: "room_manager_num",
      fieldProps: {
        placeholder: "请输入 房间管理员数量"
      },
      valueType: "input-number"
    },
    {
      label: "贵族增加管理员数量",
      labelWidth: 150,
      width: 220,
      prop: "noble_add_room_manager_num",
      fieldProps: {
        placeholder: "请输入 贵族增加管理员数量"
      },
      valueType: "input-number"
    },
    {
      label: "房间热度预设值",
      labelWidth: 150,
      width: 220,
      prop: "room_hot_val",
      fieldProps: {
        placeholder: "请输入 房间热度预设值"
      },
      valueType: "input-number"
    }
  ];

  function handleSubmit(form) {
    if (!hasPerms("createRoomConfig:save:btn")) {
      message("你没有权限", { type: "error" });
      return;
    }

    saveCreateRoomConfig(form).then(data => {
      if (data.success) {
        message("配置保存成功", { type: "success" });
      } else {
        message("配置保存失败:" + data.message, { type: "error" });
      }
    });
  }

  function handleReset() {
    form.user_wealth_level = 0;
    form.user_is_noble = 1;
    form.room_manager_num = 5;
    form.noble_add_room_manager_num = 5;
    form.room_hot_val = 10;
  }

  function getConfig() {
    getCreateRoomConfig().then(res => {
      form.user_wealth_level = res.data.user_wealth_level;
      form.user_is_noble = res.data.user_is_noble;
      form.room_manager_num = res.data.room_manager_num;
      form.noble_add_room_manager_num = res.data.noble_add_room_manager_num;
      form.room_hot_val = res.data.room_hot_val;
    });
  }

  onMounted(() => {
    getConfig();
  });

  return {
    form,
    columns,
    handleSubmit,
    handleReset,
    getConfig
  };
}

export function roomConfig() {
  const form: roomConfigData = reactive({
    room_hot_val_update_interval: 10,
    normal_user_hot_val: 1000
  });

  const columns: PlusColumn[] = [
    {
      label: "热度值更新间隔时间(分钟)",
      labelWidth: 200,
      width: 500,
      prop: "room_hot_val_update_interval",
      fieldProps: {
        placeholder: "请输入 热度值更新间隔时间(分钟)"
      },
      valueType: "input-number"
    },
    {
      label: "热度值更新中单普通用户价值",
      labelWidth: 200,
      width: 500,
      prop: "normal_user_hot_val",
      fieldProps: {
        placeholder: "请输入 热度值更新中单普通用户价值"
      },
      valueType: "input-number"
    }
  ];

  function handleSubmit(form) {
    if (!hasPerms("roomConfig:save:btn")) {
      message("你没有权限", { type: "error" });
      return;
    }

    saveRoomConfig(form).then(data => {
      if (data.success) {
        message("配置保存成功", { type: "success" });
      } else {
        message("配置保存失败:" + data.message, { type: "error" });
      }
    });
  }

  function handleReset() {
    form.room_hot_val_update_interval = 10;
    form.normal_user_hot_val = 1000;
  }

  function getConfig() {
    getRoomConfig().then(res => {
      form.room_hot_val_update_interval = res.data.room_hot_val_update_interval;
      form.normal_user_hot_val = res.data.normal_user_hot_val;
    });
  }

  onMounted(() => {
    getConfig();
  });

  return {
    form,
    columns,
    handleSubmit,
    handleReset,
    getConfig
  };
}
