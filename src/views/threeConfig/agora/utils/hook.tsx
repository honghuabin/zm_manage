import { onMounted, reactive } from "vue";
import { getAgora, saveAgora } from "./api";
import { message } from "@/utils/message";
import type { PlusColumn } from "plus-pro-components";
import type { Agora } from "./types";
import { hasPerms } from "@/utils/auth";

export function AgoraConfig() {
  const form: Agora = reactive({
    app_id: "",
    app_certificate: "",
    customer_id: "",
    customer_secret: "",
    webhook_secret: ""
  });

  const columns: PlusColumn[] = [
    {
      label: "app_id",
      labelWidth: 150,
      width: 220,
      prop: "app_id",
      fieldProps: {
        placeholder: "请输入声网 app_id"
      },
      valueType: ""
    },
    {
      label: "app_certificate",
      labelWidth: 150,
      width: 220,
      prop: "app_certificate",
      fieldProps: {
        placeholder: "请输入声网 app_certificate"
      },
      valueType: ""
    },
    {
      label: "customer_id",
      labelWidth: 150,
      width: 220,
      prop: "customer_id",
      fieldProps: {
        placeholder: "请输入声网 customer_id"
      },
      valueType: ""
    },
    {
      label: "customer_secret",
      labelWidth: 150,
      width: 220,
      prop: "customer_secret",
      fieldProps: {
        placeholder: "请输入声网 customer_secret"
      },
      valueType: ""
    },
    {
      label: "webhook_secret",
      labelWidth: 150,
      width: 220,
      prop: "webhook_secret",
      fieldProps: {
        placeholder: "请输入声网 webhook_secret"
      },
      valueType: ""
    }
  ];

  function handleSubmit(form) {
    if (!hasPerms("agora:save:btn")) {
      message("你没有权限", { type: "error" });
    }
    saveAgora(form).then(data => {
      if (data.success) {
        message("配置保存成功", { type: "success" });
      } else {
        message("配置保存失败:" + data.message, { type: "error" });
      }
    });
  }

  function handleReset() {
    form.app_id = "";
    form.app_certificate = "";
    form.customer_id = "";
    form.customer_secret = "";
    form.webhook_secret = "";
  }

  function getConfig() {
    getAgora().then(res => {
      form.app_id = res.data.app_id;
      form.app_certificate = res.data.app_certificate;
      form.customer_id = res.data.customer_id;
      form.customer_secret = res.data.customer_secret;
      form.webhook_secret = res.data.webhook_secret;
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
