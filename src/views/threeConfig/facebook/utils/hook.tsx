import { onMounted, reactive } from "vue";
import { getFacebookConfig, saveFacebookConfig } from "./api";
import { message } from "@/utils/message";
import type { PlusColumn } from "plus-pro-components";
import type { facebook } from "./types";
import {hasPerms} from "@/utils/auth";

export function facebookConfig() {
  const form: facebook = reactive({
    app_id: "",
    app_secret: ""
  });

  const columns: PlusColumn[] = [
    {
      label: "app id",
      labelWidth: 150,
      width: 220,
      prop: "app_id",
      fieldProps: {
        placeholder: "请输入 app id"
      },
      valueType: ""
    },
    {
      label: "app secret",
      labelWidth: 150,
      width: 220,
      prop: "app_secret",
      fieldProps: {
        placeholder: "请输入 app secret"
      },
      valueType: ""
    }
  ];

  function handleSubmit(form) {
    if (!hasPerms("facebook:save:btn")) {
      message("你没有权限", { type: "error"});
    }
    saveFacebookConfig(form).then(data => {
      if (data.success) {
        message("配置保存成功", { type: "success" });
      } else {
        message("配置保存失败:" + data.message, { type: "error" });
      }
    });
  }

  function handleReset() {
    form.app_id = "";
    form.app_secret = "";
  }

  function getConfig() {
    getFacebookConfig().then(res => {
      form.app_id = res.data.app_id;
      form.app_secret = res.data.app_secret;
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
