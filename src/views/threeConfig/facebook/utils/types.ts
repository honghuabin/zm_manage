type facebook = {
  /** app_id */
  app_id: string;
  /** app_secret */
  app_secret: string;
};

type GetResult = {
  message: string;
  success: boolean;
  data: facebook;
};

export type { facebook, GetResult };
