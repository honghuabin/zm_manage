import { onMounted, reactive } from "vue";
import { getGoogleConfig, saveGoogleConfig } from "./api";
import { message } from "@/utils/message";
import type { PlusColumn } from "plus-pro-components";
import type { google } from "./types";
import { hasPerms } from "@/utils/auth";

export function googleConfig() {
  const form: google = reactive({
    client_id: "",
    package_name: ""
  });

  const columns: PlusColumn[] = [
    {
      label: "client id",
      labelWidth: 150,
      width: 220,
      prop: "client_id",
      fieldProps: {
        placeholder: "请输入client id"
      },
      valueType: ""
    },
    {
      label: "包名",
      labelWidth: 150,
      width: 220,
      prop: "package_name",
      fieldProps: {
        placeholder: "请输入包名"
      },
      valueType: ""
    }
  ];

  function handleSubmit(form) {
    if (!hasPerms("google:save:btn")) {
      message("你没有权限", { type: "error" });
    }
    saveGoogleConfig(form).then(data => {
      if (data.success) {
        message("配置保存成功", { type: "success" });
      } else {
        message("配置保存失败:" + data.message, { type: "error" });
      }
    });
  }

  function handleReset() {
    form.client_id = "";
    form.package_name = "";
  }

  function getConfig() {
    getGoogleConfig().then(res => {
      form.client_id = res.data.client_id;
      form.package_name = res.data.package_name;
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
