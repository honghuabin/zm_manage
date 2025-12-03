import { onMounted, reactive } from "vue";
import { getAliOss, saveAliOss } from "./api";
import { message } from "@/utils/message";
import type { PlusColumn } from "plus-pro-components";
import type { AWSS3 } from "./types";
import { hasPerms } from "@/utils/auth";

export function awsS3() {
  const form: AWSS3 = reactive({
    key: "",
    secret: "",
    region: "",
    bucket: "",
    role_arn: "",
    endpoint: ""
  });

  const columns: PlusColumn[] = [
    {
      label: "Key",
      labelWidth: 150,
      width: 220,
      prop: "key",
      fieldProps: {
        placeholder: "请输入 key"
      },
      valueType: ""
    },
    {
      label: "Secret",
      labelWidth: 150,
      width: 220,
      prop: "secret",
      fieldProps: {
        placeholder: "请输入 Secret"
      },
      valueType: ""
    },
    {
      label: "Region",
      labelWidth: 150,
      width: 220,
      prop: "region",
      fieldProps: {
        placeholder: "请输入 区域"
      },
      valueType: ""
    },
    {
      label: "Bucket",
      labelWidth: 150,
      width: 220,
      prop: "bucket",
      fieldProps: {
        placeholder: "请输入 bucket"
      },
      valueType: ""
    },
    {
      label: "RoleArn",
      labelWidth: 150,
      width: 220,
      prop: "role_arn",
      fieldProps: {
        placeholder: "请输入 RoleArn，临时上传凭证生成角色"
      },
      valueType: ""
    },
    {
      label: "Bucket 外网域名",
      labelWidth: 150,
      width: 220,
      prop: "endpoint",
      fieldProps: {
        placeholder: "请输入 访问域名"
      },
      valueType: ""
    }
  ];

  function handleSubmit(form) {
    if (!hasPerms("awss3:save:btn")) {
      message("你没有权限", { type: "error" });
    }
    saveAliOss(form).then(data => {
      if (data.success) {
        message("配置保存成功", { type: "success" });
      } else {
        message("配置保存失败:" + data.message, { type: "error" });
      }
    });
  }

  function handleReset() {
    form.key = "";
    form.secret = "";
    form.bucket = "";
    form.endpoint = "";
    form.region = "";
    form.role_arn = "";
  }

  function getConfig() {
    getAliOss().then(res => {
      form.key = res.data.key;
      form.secret = res.data.secret;
      form.bucket = res.data.bucket;
      form.region = res.data.region;
      form.endpoint = res.data.endpoint;
      form.role_arn = res.data.role_arn;
    });
  }

  onMounted(() => {
    getConfig();
  });

  return {
    form,
    columns,
    handleSubmit,
    handleReset,
    getConfig
  };
}
