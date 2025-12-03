type Agora = {
  app_id: string;
  app_certificate: string;
  customer_id: string;
  customer_secret: string;
  webhook_secret: string;
};

type GetResult = {
  message: string;
  success: boolean;
  data: Agora;
};

export type { Agora, GetResult };
