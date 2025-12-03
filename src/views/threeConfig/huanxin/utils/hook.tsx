import { onMounted, reactive } from "vue";
import { getHuanxin, saveHuanxin } from "./api";
import { message } from "@/utils/message";
import type { PlusColumn } from "plus-pro-components";
import type { Huanxin } from "./types";
import { hasPerms } from "@/utils/auth";

export function HuanxinConfig() {
  const form: Huanxin = reactive({
    org_name: "",
    app_name: "",
    client_id: "",
    client_secret: ""
  });

  const columns: PlusColumn[] = [
    {
      label: "环信企业orgName",
      labelWidth: 150,
      width: 220,
      prop: "org_name",
      fieldProps: {
        placeholder: "请输入环信企业orgName"
      },
      valueType: ""
    },
    {
      label: "环信应用appName",
      labelWidth: 150,
      width: 220,
      prop: "app_name",
      fieldProps: {
        placeholder: "请输入环信应用appName"
      },
      valueType: ""
    },
    {
      label: "环信clientId",
      labelWidth: 150,
      width: 220,
      prop: "client_id",
      fieldProps: {
        placeholder: "请输入环信clientId"
      },
      valueType: ""
    },
    {
      label: "环信clientSecret",
      labelWidth: 150,
      width: 220,
      prop: "client_secret",
      fieldProps: {
        placeholder: "请输入环信clientSecret"
      },
      valueType: ""
    }
  ];

  function handleSubmit(form) {
    if (!hasPerms("huanxin:save:btn")) {
      message("你没有权限", { type: "error" });
    }
    saveHuanxin(form).then(data => {
      if (data.success) {
        message("配置保存成功", { type: "success" });
      } else {
        message("配置保存失败:" + data.message, { type: "error" });
      }
    });
  }

  function handleReset() {
    form.org_name = "";
    form.app_name = "";
    form.client_id = "";
    form.client_secret = "";
  }

  function getConfig() {
    getHuanxin().then(res => {
      form.org_name = res.data.org_name;
      form.app_name = res.data.app_name;
      form.client_id = res.data.client_id;
      form.client_secret = res.data.client_secret;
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
