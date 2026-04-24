import NavigationBar from './NavigationBar';

interface CommissionRuleDetailPageProps {
  onBack: () => void;
}

export default function CommissionRuleDetailPage({ onBack }: CommissionRuleDetailPageProps) {
  return (
    <div className="fixed inset-0 z-50 bg-[#2a2a2a]">
      {/* Header */}
      <div className="sticky top-0 z-10">
        <div className="max-w-[375px] mx-auto h-[44px] bg-white">
          <NavigationBar title="分账规则详情" onBack={onBack} />
        </div>
      </div>

      {/* Fixed Header Info Card */}
      <div className="sticky top-[44px] z-10">
        <div className="max-w-[375px] mx-auto bg-[#f5f5f5] px-[10px] pt-[10px]">
          <div className="bg-white rounded-[4px] w-[355px] px-4 py-3">
            <p className="text-[16px] text-[#3e3e3e] leading-[22px]" style={{ fontWeight: 700 }}>
              门店分账(门店支付给总部)
            </p>
            <p className="text-[14px] text-[#818181] leading-[20px] mt-1">
              品牌基于门店交易抽成；门店独立收款，品牌根据门店的每笔交易在线抽成
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[375px] mx-auto bg-[#f5f5f5] min-h-screen pb-6 px-[10px] pt-[10px]">
        {/* 基本信息 Card */}
        <div className="bg-white rounded-[4px] w-[355px] px-4 py-3 mb-[10px]">
          <p className="text-[16px] text-[#3e3e3e] leading-[22px] mb-3" style={{ fontWeight: 700 }}>
            基本信息
          </p>
          
          <div className="space-y-2">
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">规则名称:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">啡尝解忧12家店 分成比例5%</span>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">备注:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">-</span>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">手续费:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">门店承担</span>
            </div>
          </div>
        </div>

        {/* 规则设置 Card */}
        <div className="bg-white rounded-[4px] w-[355px] px-4 py-3 mb-[10px]">
          <p className="text-[16px] text-[#3e3e3e] leading-[22px] mb-3" style={{ fontWeight: 700 }}>
            规则设置
          </p>
          
          <div className="space-y-2">
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">分账类型:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">全营业额分账-按渠道独立分账</span>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">分账渠道:</span>
              <div className="flex-1">
                <div className="text-[14px] text-[#3e3e3e] leading-[20px]">店内收银销售</div>
                <div className="text-[14px] text-[#3e3e3e] leading-[20px] mt-1">网单</div>
                <div className="text-[14px] text-[#3e3e3e] leading-[20px] mt-1">美团外卖</div>
                <div className="text-[14px] text-[#3e3e3e] leading-[20px] mt-1">饿了么外卖</div>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">款项:</span>
              <div className="flex-1">
                <div className="text-[14px] text-[#3e3e3e] leading-[20px]">现金支付</div>
                <div className="text-[14px] text-[#3e3e3e] leading-[20px] mt-1">预付卡</div>
                <div className="text-[14px] text-[#3e3e3e] leading-[20px] mt-1">次卡</div>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">分账比例:</span>
              <div className="flex-1">
                <div className="text-[14px] text-[#3e3e3e] leading-[20px] mb-1" style={{ fontWeight: 700 }}>银豹销售单据</div>
                <div className="text-[14px] text-[#3e3e3e] leading-[20px]">
                  销售额 0 至 5000 元，分账比例 3%
                </div>
                <div className="text-[14px] text-[#3e3e3e] leading-[20px] mt-1">
                  销售额 5000 至 99999999 元，分账比例 5%
                </div>
                <div className="text-[14px] text-[#3e3e3e] leading-[20px] mt-2" style={{ fontWeight: 700 }}>外部外卖订单</div>
                <div className="text-[14px] text-[#3e3e3e] leading-[20px]">
                  销售额 0 至 99999999 元，分账比例 4%
                </div>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">封顶值:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">99999999 元</span>
            </div>
          </div>
        </div>

        {/* 更多设置 Card */}
        <div className="bg-white rounded-[4px] w-[355px] px-4 py-3 mb-[10px]">
          <p className="text-[16px] text-[#3e3e3e] leading-[22px] mb-3" style={{ fontWeight: 700 }}>
            更多设置
          </p>
          
          <div className="space-y-2">
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">账单生成方式:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">按周期</span>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">账单生成周期:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">每月5日结算上月费用</span>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">总部审核账单:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">需要</span>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">支付账单周期:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">账单日后第7个自然日</span>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">账单下发方式:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">手动下发</span>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">门店确认账单:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">需要</span>
            </div>
            <div className="flex items-start">
              <span className="text-[14px] text-[#818181] leading-[20px] w-[88px]">规则有效期:</span>
              <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">2024.01.10 至 长期</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}