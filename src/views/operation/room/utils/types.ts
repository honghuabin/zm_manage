interface FormItemProps {
  id: number; // id
  rid: string; // 房间的uuid
  uid: string; // 房主id
  name: string; // 房间名称
  nickname: string; // 房主名称
  cover: string; // 房间封面
  introduce: string; // 房间介绍
  type: number; // 房间类型
  agent_name: string; // 代理名称
  flowing: number; // 房间流水
  cost: number; // 房间消耗
  status: number; // 房间状态
  image: null;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
