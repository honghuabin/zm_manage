type google = {
  /** client_id */
  client_id: string;
  /** package_name */
  package_name: string;
};

type GetResult = {
  message: string;
  success: boolean;
  data: google;
};

export type { google, GetResult };
