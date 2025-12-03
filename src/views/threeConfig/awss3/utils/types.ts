type AWSS3 = {
  /** key */
  key: string;
  /** secret */
  secret: string;
  /** S3服务所在的地理区域（如:ml-search[us-east-1]） */
  region: string;
  /** 存储桶,存储桶是对象的容器 */
  bucket: string;
  /** 生成临时上传凭证的角色 */
  role_arn: string;
  /** 请求域名 */
  endpoint: string;
};

type GetResult = {
  message: string;
  success: boolean;
  data: AWSS3;
};

export type { AWSS3, GetResult };
