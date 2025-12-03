interface FormItemProps {
  id: number;
  name: string;
}
interface FormProps {
  formInline: FormItemProps;
}

// 定义单个数据项的类型
interface RoomTypeItem {
  label: string;
  value: number;
}

// 定义接口返回的完整类型
interface RoomTypeResponse {
  success: boolean;
  data: RoomTypeItem[];
  message: string;
}

export type { FormItemProps, FormProps, RoomTypeResponse, RoomTypeItem };
