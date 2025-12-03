interface FormItemProps {
  id: number;
  room_id: string;
  // cover: string;
  // name: string;
  // introduce: string;
  // status: number;
  // status_txt: string;
  // create_time: string;
  // confirm_time: string;
  refuse_reason: string;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
