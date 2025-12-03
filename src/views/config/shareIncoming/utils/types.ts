type shareIncomeData = {
  /** 用户获取收到礼物价值的百分比 */
  user_get_coins_ratio: number;
  /** coins转化成钻石的比例 */
  coins_change_diamond_ratio: number;
  /** 充值金额转钻石比例 */
  recharge_diamond_ratio: number;
  /** 充值金额赠送比例 */
  recharge_give_ratio: number;
};

type GetResult = {
  message: string;
  success: boolean;
  data: shareIncomeData;
};

export type { shareIncomeData, GetResult };
