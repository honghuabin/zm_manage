import { onMounted, reactive } from "vue";
import { getShareIncome, saveShareIncome } from "./api";
import { message } from "@/utils/message";
import type { PlusColumn } from "plus-pro-components";
import type { shareIncomeData } from "./types";
import { hasPerms } from "@/utils/auth";

export function shareIncome() {
  const form: shareIncomeData = reactive({
    user_get_coins_ratio: 0,
    coins_change_diamond_ratio: 1,
    recharge_diamond_ratio: 1,
    recharge_give_ratio: 1
  });

  const columns: PlusColumn[] = [
    {
      label: "用户收益比例",
      labelWidth: 220,
      width: 220,
      prop: "user_get_coins_ratio",
      fieldProps: {
        placeholder: "请输入 用户收益比例"
      },
      valueType: "input-number"
    },
    {
      label: "coins转钻石比例",
      labelWidth: 220,
      width: 220,
      prop: "coins_change_diamond_ratio",
      fieldProps: {
        placeholder: "请输入 coins转钻石比例"
      },
      valueType: "input-number"
    },
    {
      label: "充值金额转钻石比例",
      labelWidth: 220,
      width: 220,
      prop: "recharge_diamond_ratio",
      fieldProps: {
        placeholder: "请输入 充值金额转钻石比例"
      },
      valueType: "input-number"
    },
    {
      label: "充值金额赠送比例",
      labelWidth: 220,
      width: 220,
      prop: "recharge_give_ratio",
      fieldProps: {
        placeholder: "请输入 充值金额赠送比例"
      },
      valueType: "input-number"
    }
  ];

  function handleSubmit(form) {
    if (!hasPerms("shareIncoming:save:btn")) {
      message("你没有权限", { type: "error" });
      return;
    }

    saveShareIncome(form).then(data => {
      if (data.success) {
        message("配置保存成功", { type: "success" });
      } else {
        message("配置保存失败:" + data.message, { type: "error" });
      }
    });
  }

  function handleReset() {
    form.user_get_coins_ratio = 0;
    form.coins_change_diamond_ratio = 1;
    form.recharge_diamond_ratio = 1000;
    form.recharge_give_ratio = 0;
  }

  function getConfig() {
    getShareIncome().then(res => {
      form.user_get_coins_ratio = res.data.user_get_coins_ratio;
      form.coins_change_diamond_ratio = res.data.coins_change_diamond_ratio;
      form.recharge_diamond_ratio =
        res.data.recharge_diamond_ratio;
      form.recharge_give_ratio = res.data.recharge_give_ratio;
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
