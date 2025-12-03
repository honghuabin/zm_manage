interface FormItemProps {
  id: number;
  uid: string;
  avatar: string;
  avatar_data: null;
  nickname: string;
  country_code: string;
  sign: string;
  wealth_level: number;
  charm_level: number;
  online_status: number;
}
interface FormProps {
  formInline: FormItemProps;
}

interface SendFormItemProps {
  id: number;
  nickname: string;
  car_id: string;
  avatar_frame_id: string;
  noble_level: string;
  uuid_id: string;
}
interface SendFormProps {
  formInline: SendFormItemProps;
}
export type { FormItemProps, FormProps, SendFormItemProps, SendFormProps };
