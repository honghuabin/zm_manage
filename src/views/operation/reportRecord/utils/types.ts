interface FormItemProps {
  id: number;
  report_uid: number;
  report_obj_type: number;
  report_type_id: number;
  content: string;
  report_obj_id: number;
  status: number;
  create_time: number;
  finish_time: number;
  finish_uid: number;
  finish_content: string;
}
interface FormProps {
  formInline: FormItemProps;
}

// 定义单个数据项的类型
interface ReportItem {
  label: string;
  value: number;
  type: number;
}

// 定义接口返回的完整类型
interface ReportResponse {
  success: boolean;
  data: ReportItem[];
  message: string;
}

export type { FormItemProps, FormProps, ReportItem, ReportResponse };
