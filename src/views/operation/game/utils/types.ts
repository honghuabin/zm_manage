interface FormItemProps {
  id: number;
  game_id: string;
  name: string;
  pic: string;
  path: string;
  agent_id: number;
  show_in_room: number;
  status: number;
  desc: string;
  image: null;
  loading: boolean;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
