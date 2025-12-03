interface FormItemProps {
  uid: number;
  uuid: string;
  avatar: string;
  nickname: string;
  country_code: string;
  sign: string;
  agent_uid: number;
  level: number;
  avatar_data: null;
}
interface FormProps {
  formInline: FormItemProps;
}

interface AnchorLevels {
  label: string;
  value: number;
}

interface Agents {
  label: string;
  value: number;
}

interface ForbiddenItemProps {
  uid: string;
  nickname: string;
  type: string;
  remark: string;
}

interface ForbiddenProps {
  formInline: ForbiddenItemProps;
}

interface PhoneList {
  success: boolean;
  data?: {
    /** 列表数据 */
    list: Array<any>;
  };
}

export type {
  FormItemProps,
  FormProps,
  AnchorLevels,
  Agents,
  ForbiddenItemProps,
  ForbiddenProps,
  PhoneList
};
