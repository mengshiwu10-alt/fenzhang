interface PaymentDetailCardProps {
  actualAmount: string;
  billAmount: string;
  fee: string;
  adjustmentAmount: string;
}

import { ChevronDown, ChevronRight, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export default function PaymentDetailCard({
  actualAmount,
  billAmount,
  fee,
  adjustmentAmount
}: PaymentDetailCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isNetOrderExpanded, setIsNetOrderExpanded] = useState(false);
  const [isCommissionExpanded, setIsCommissionExpanded] = useState(false);
  const [isCommissionItemExpanded, setIsCommissionItemExpanded] = useState(false);
  const [showMinAmountTooltip, setShowMinAmountTooltip] = useState(false);

  return (
    <div className="bg-white rounded-[4px] w-[355px]">
      <div className="p-[14px]">
        {/* Header */}
        <div className="mb-3">
          <h2 className="text-[15px] text-[#3e3e3e]" style={{ fontWeight: 700 }}>款项明细</h2>
        </div>

        {/* Formula Section */}
        <div className="overflow-x-auto -mx-[14px] px-[14px] mb-4">
          <div className="flex items-center justify-between min-w-max">
            {/* Actual Amount */}
            <div className="flex flex-col items-center">
              <p className="text-[12px] text-[#818181] mb-2 text-center whitespace-nowrap">实际账单金额</p>
              <p className="text-[18px] text-[#3e3e3e] whitespace-nowrap" style={{ fontWeight: 700 }}>{actualAmount}</p>
            </div>

            {/* Equals Sign */}
            <div className="text-[20px] text-[#3e3e3e] mx-2">=</div>

            {/* Bill Amount */}
            <div className="flex flex-col items-center">
              <p className="text-[12px] text-[#818181] mb-2 text-center whitespace-nowrap">账单金额</p>
              <p className="text-[18px] text-[#3e3e3e] whitespace-nowrap" style={{ fontWeight: 700 }}>{billAmount}</p>
            </div>

            {/* Minus Sign */}
            <div className="text-[20px] text-[#3e3e3e] mx-2">-</div>

            {/* Fee */}
            <div className="flex flex-col items-center">
              <p className="text-[12px] text-[#818181] mb-2 text-center whitespace-nowrap">手续费</p>
              <p className="text-[18px] text-[#3e3e3e] whitespace-nowrap" style={{ fontWeight: 700 }}>{fee}</p>
            </div>

            {/* Minus Sign */}
            <div className="text-[20px] text-[#3e3e3e] mx-2">-</div>

            {/* Adjustment Amount */}
            <div className="flex flex-col items-center">
              <p className="text-[12px] text-[#818181] mb-2 text-center whitespace-nowrap">整单调整金额</p>
              <p className="text-[18px] text-[#3e3e3e] whitespace-nowrap" style={{ fontWeight: 700 }}>{adjustmentAmount}</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[0.5px] bg-[#f0f0f0] my-3"></div>

        {/* Notice Text */}
        <div className="space-y-2 mb-4">
          <p className="text-[12px] text-[#818181] leading-[18px]">
            实际账单金额为正数，需要门店向总部支付；金额为负数，需要总部向门店支付；
          </p>
          <p className="text-[12px] text-[#818181] leading-[18px]">
            结算的交易类型：消费、反结账，不包括"会员后台-卡列表"操作的余额调整（余额补录、余额扣减）
          </p>
        </div>

        {/* Payment Type Table */}
        <div className="overflow-x-auto -mx-[14px] px-[14px]">
          <table className="w-full text-[13px]">
            <thead>
              {/* Level 1 Headers */}
              <tr className="bg-[#f5f5f5] h-[46px]">
                <th className="px-2 text-left text-[#3e3e3e] whitespace-nowrap w-[100px]" style={{ fontWeight: 700 }}>款项类型</th>
                <th className="px-2 text-left text-[#3e3e3e] whitespace-nowrap" style={{ fontWeight: 700 }}>分账比例</th>
                <th className="px-2 text-right text-[#3e3e3e] whitespace-nowrap w-[80px]" style={{ fontWeight: 700 }}>账单金额</th>
                <th className="px-2 text-right text-[#3e3e3e] whitespace-nowrap w-[100px]" style={{ fontWeight: 700 }}>订单有效金额</th>
              </tr>
            </thead>
            <tbody>
              {/* Level 1 - 营业款项 */}
              <tr className="border-t border-[#f0f0f0] h-[46px]">
                <td className="px-2 text-[#3e3e3e] whitespace-nowrap">
                  <button 
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-1 text-[13px]"
                  >
                    {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                    <span>营业款项</span>
                  </button>
                </td>
                <td className="px-2 text-[#3e3e3e] whitespace-nowrap">营业实收0元及以上</td>
                <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">{billAmount}</td>
                <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">{actualAmount}</td>
              </tr>

              {/* Level 2 & 3 Expanded Content */}
              {isExpanded && (
                <tr className="bg-[#fafafa]">
                  <td colSpan={4} className="p-0">
                    <table className="w-full text-[13px]">
                      <thead>
                        <tr className="h-[46px]">
                          <th className="px-2 text-left text-[#3e3e3e] whitespace-nowrap pl-6 w-[120px]" style={{ fontWeight: 700 }}>款项名称</th>
                          <th className="px-2 text-right text-[#3e3e3e] whitespace-nowrap w-[80px]" style={{ fontWeight: 700 }}>订单金额</th>
                          <th className="px-2 text-right text-[#3e3e3e] whitespace-nowrap w-[80px]" style={{ fontWeight: 700 }}>退款金额</th>
                          <th className="px-2 text-right text-[#3e3e3e] whitespace-nowrap w-[90px]" style={{ fontWeight: 700 }}>有效订单金额</th>
                          <th className="px-2 text-left text-[#3e3e3e] whitespace-nowrap w-[70px]" style={{ fontWeight: 700 }}>分账比例</th>
                          <th className="px-2 text-right text-[#3e3e3e] whitespace-nowrap w-[80px]" style={{ fontWeight: 700 }}>账单金额</th>
                          <th className="px-2 text-left text-[#3e3e3e] whitespace-nowrap w-[100px]" style={{ fontWeight: 700 }}>操作</th>
                        </tr>
                      </thead>
                      <tbody>
                        {/* Level 2 - 网单 */}
                        <tr className="h-[46px]">
                          <td className="px-2 text-[#3e3e3e] whitespace-nowrap">
                            <button 
                              onClick={() => setIsNetOrderExpanded(!isNetOrderExpanded)}
                              className="flex items-center gap-1 pl-6 text-[13px]"
                            >
                              {isNetOrderExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                              <span>网单</span>
                            </button>
                          </td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">300.69</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">0.00</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">300.69</td>
                          <td className="px-2 text-[#3e3e3e] whitespace-nowrap">5%</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">15.03</td>
                          <td className="px-2">
                            <button className="text-[#2878FF] text-[13px] whitespace-nowrap">分账订单明细</button>
                          </td>
                        </tr>

                        {/* Level 3 - 微信支付 */}
                        {isNetOrderExpanded && (
                          <tr className="h-[46px]">
                            <td className="px-2 text-[#3e3e3e] whitespace-nowrap pl-12">微信支付</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">300.00</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">0.00</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">300.00</td>
                            <td className="px-2 text-[#3e3e3e] whitespace-nowrap">5%</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">15.00</td>
                            <td className="px-2">
                              <button className="text-[#2878FF] text-[13px] whitespace-nowrap">分账订单明细</button>
                            </td>
                          </tr>
                        )}

                        {/* Level 3 - 支付宝 */}
                        {isNetOrderExpanded && (
                          <tr className="h-[46px]">
                            <td className="px-2 text-[#3e3e3e] whitespace-nowrap pl-12">支付宝</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">0.69</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">0.00</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">0.69</td>
                            <td className="px-2 text-[#3e3e3e] whitespace-nowrap">5%</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">0.03</td>
                            <td className="px-2">
                              <button className="text-[#2878FF] text-[13px] whitespace-nowrap">分账订单明细</button>
                            </td>
                          </tr>
                        )}

                        {/* Level 2 - 佣金 */}
                        <tr className="h-[46px]">
                          <td className="px-2 text-[#3e3e3e] whitespace-nowrap">
                            <button 
                              onClick={() => setIsCommissionItemExpanded(!isCommissionItemExpanded)}
                              className="flex items-center gap-1 pl-6 text-[13px]"
                            >
                              {isCommissionItemExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                              <span>佣金</span>
                            </button>
                          </td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">100.00</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">0.00</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">100.00</td>
                          <td className="px-2 text-[#3e3e3e] whitespace-nowrap">10%</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">10.00</td>
                          <td className="px-2">
                            <button className="text-[#2878FF] text-[13px] whitespace-nowrap">分账订单明细</button>
                          </td>
                        </tr>

                        {/* Level 3 - 佣金支付 */}
                        {isCommissionItemExpanded && (
                          <tr className="h-[46px]">
                            <td className="px-2 text-[#3e3e3e] whitespace-nowrap pl-12">佣金支付</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">100.00</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">0.00</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">100.00</td>
                            <td className="px-2 text-[#3e3e3e] whitespace-nowrap">10%</td>
                            <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">10.00</td>
                            <td className="px-2">
                              <button className="text-[#2878FF] text-[13px] whitespace-nowrap">分账订单明细</button>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </td>
                </tr>
              )}

              {/* Level 1 - 营业分成 */}
              <tr className="border-t border-[#f0f0f0] h-[46px]">
                <td className="px-2 text-[#3e3e3e] whitespace-nowrap">
                  <button 
                    onClick={() => setIsCommissionExpanded(!isCommissionExpanded)}
                    className="flex items-center gap-1 text-[13px]"
                  >
                    {isCommissionExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                    <span>营业分成</span>
                  </button>
                </td>
                <td className="px-2 text-[#3e3e3e] whitespace-nowrap">按营业实收0-1000元，结算比例10%</td>
                <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">50.00</td>
                <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">1000.00</td>
              </tr>

              {/* Level 2 - 营业分成展开内容 */}
              {isCommissionExpanded && (
                <tr className="bg-[#fafafa]">
                  <td colSpan={4} className="p-0">
                    <table className="w-full text-[13px]">
                      <thead>
                        <tr className="h-[46px]">
                          <th className="px-2 text-left text-[#3e3e3e] whitespace-nowrap pl-6 w-[120px]" style={{ fontWeight: 700 }}>款项名称</th>
                          <th className="px-2 text-right text-[#3e3e3e] whitespace-nowrap w-[80px]" style={{ fontWeight: 700 }}>订单金额</th>
                          <th className="px-2 text-right text-[#3e3e3e] whitespace-nowrap w-[80px]" style={{ fontWeight: 700 }}>退款金额</th>
                          <th className="px-2 text-right text-[#3e3e3e] whitespace-nowrap w-[90px]" style={{ fontWeight: 700 }}>有效订单金额</th>
                          <th className="px-2 text-left text-[#3e3e3e] whitespace-nowrap w-[70px]" style={{ fontWeight: 700 }}>分账比例</th>
                          <th className="px-2 text-right text-[#3e3e3e] whitespace-nowrap w-[80px]" style={{ fontWeight: 700 }}>账单金额</th>
                          <th className="px-2 text-left text-[#3e3e3e] whitespace-nowrap w-[100px]" style={{ fontWeight: 700 }}>操作</th>
                        </tr>
                      </thead>
                      <tbody>
                        {/* 订单-店内收银销售 */}
                        <tr className="h-[46px]">
                          <td className="px-2 text-[#3e3e3e] whitespace-nowrap pl-6">订单-店内收银销售</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">600.00</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">0.00</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">600.00</td>
                          <td className="px-2 text-[#3e3e3e] whitespace-nowrap">10%</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">60.00</td>
                          <td className="px-2">
                            <button className="text-[#2878FF] text-[13px] whitespace-nowrap">分账订单明细</button>
                          </td>
                        </tr>

                        {/* 订单-小程序自提 */}
                        <tr className="h-[46px]">
                          <td className="px-2 text-[#3e3e3e] whitespace-nowrap pl-6">订单-小程序自提</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">400.00</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">0.00</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">400.00</td>
                          <td className="px-2 text-[#3e3e3e] whitespace-nowrap">10%</td>
                          <td className="px-2 text-[#3e3e3e] text-right whitespace-nowrap">40.00</td>
                          <td className="px-2">
                            <button className="text-[#2878FF] text-[13px] whitespace-nowrap">分账订单明细</button>
                          </td>
                        </tr>

                        {/* 统计行 - 账单金额和保底金额 */}
                        <tr className="h-[46px] border-t border-[#f0f0f0]">
                          <td colSpan={7} className="px-2">
                            <div className="flex items-center gap-4 pl-2">
                              <div className="flex items-center gap-2">
                                <span className="text-[#3e3e3e] text-[13px]" style={{ fontWeight: 700 }}>账单金额：</span>
                                <span className="text-[#3e3e3e] text-[13px] line-through" style={{ fontWeight: 700 }}>100.00</span>
                              </div>
                              <div className="flex items-center gap-1 relative">
                                <span className="text-[#3e3e3e] text-[13px]" style={{ fontWeight: 700 }}>保底金额</span>
                                <button 
                                  onClick={() => setShowMinAmountTooltip(!showMinAmountTooltip)}
                                  className="flex items-center"
                                >
                                  <HelpCircle size={14} className="text-[#818181]" />
                                </button>
                                <span className="text-[#3e3e3e] text-[13px]" style={{ fontWeight: 700 }}>：50.00</span>
                                
                                {/* Tooltip */}
                                {showMinAmountTooltip && (
                                  <div className="absolute bottom-full left-0 mb-2 w-[200px] bg-[#3e3e3e] text-white text-[12px] p-2 rounded shadow-lg z-10">
                                    账单金额少于保底金额，按保底金额收取
                                    <div className="absolute top-full left-4 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#3e3e3e]"></div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}