type createRoomConfigData = {
  /** 用户创建房间财富等级要求 */
  user_wealth_level: number;
  /** 用户创建房间是否要是贵族 */
  user_is_noble: number;
  /** 房间管理员数量 */
  room_manager_num: number;
  /** 贵族可增加房间管理员数量 */
  noble_add_room_manager_num: number;
  /** 房间热度预设值 */
  room_hot_val: number;
};

type roomConfigData = {
  /** 热度值更新间隔时间(分钟) */
  room_hot_val_update_interval: number;
  /** 热度值更新中单普通用户价值 */
  normal_user_hot_val: number;
};

type createRoomConfigResult = {
  message: string;
  success: boolean;
  data: createRoomConfigData;
};

type roomConfigResult = {
  message: string;
  success: boolean;
  data: roomConfigData;
};

export type {
  createRoomConfigData,
  roomConfigData,
  createRoomConfigResult,
  roomConfigResult
};
