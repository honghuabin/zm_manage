interface FormItemProps {
  id: number;
  coins: number;
  base_salary: number;
  limit_time: number;
  time_reward: number;
  anchor_salary: number;
  agent_salary: number;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
