type Huanxin = {
  org_name: string;
  app_name: string;
  client_id: string;
  client_secret: string;
};

type GetResult = {
  message: string;
  success: boolean;
  data: Huanxin;
};

export type { Huanxin, GetResult };
