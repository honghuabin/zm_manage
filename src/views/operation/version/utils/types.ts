interface FormItemProps {
  id: number;
  version: string;
  update: number;
  content: string;
  type: number;
  game: number;
  room: number;
  status: number;
  facebook_login: number;
  google_login: number;
  account_login: number;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
