import { useState } from 'react';
import NavigationBar from './NavigationBar';
import CommissionRuleDetailPage from './CommissionRuleDetailPage';
import Tag from './Tag';

interface OnlinePaymentDetailPageProps {
  onBack: () => void;
  detailData: {
    // 订单信息卡片
    commissionPlan: string;
    cashierTime: string;
    salesOrderNumber: string;
    upstreamOrderNumber: string;
    orderAmount: string;
    orderType: string;
    paymentMethod: string;
    transactionStatus: string;
    billNumber: string;
    orderTime: string;
    
    // 分账信息卡片
    commissionTime: string;
    commissionAmount: string;
    commissionStatus: string;
    merchantCommissionOrderNumber: string;
    commissionInitiator: string;
    settlementStore: string;
    accountPeriodTime: string;
    
    // 账单信息卡片
    relatedBillNumber: string;
    billType: string;
    commissionReceiverName: string;
    commissionReceiverAccount: string;
    commissionReceiverInstitution: string;
    merchantNumber: string;
  };
}

export default function OnlinePaymentDetailPage({ onBack, detailData }: OnlinePaymentDetailPageProps) {
  const [showRuleDetail, setShowRuleDetail] = useState(false);

  // Determine tag type based on commission status
  const getStatusTagType = () => {
    if (detailData.commissionStatus === '已分账') {
      return 'success' as const;
    } else if (detailData.commissionStatus === '待分账') {
      return 'pending' as const;
    } else {
      return 'error' as const;
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 bg-[#2a2a2a]">
        {/* Header */}
        <div className="sticky top-0 z-10">
          <div className="max-w-[375px] mx-auto h-[44px] bg-white">
            <NavigationBar title="在线支付明细" onBack={onBack} />
          </div>
        </div>

        {/* Fixed Header Info Card - 分账金额突出显示 */}
        <div className="sticky top-[44px] z-10">
          <div className="max-w-[375px] mx-auto bg-[#f5f5f5] px-[10px] pt-[10px]">
            <div className="bg-white rounded-[4px] w-[355px] px-4 py-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] text-[#818181] leading-[16px] mb-1">
                    分账金额
                  </p>
                  <p className="text-[24px] text-[#3e3e3e] leading-[32px]" style={{ fontWeight: 700 }}>
                    ¥{detailData.commissionAmount}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Tag type={getStatusTagType()}>{detailData.commissionStatus}</Tag>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-[375px] mx-auto bg-[#f5f5f5] min-h-screen pb-6 px-[10px] pt-[10px]">
          {/* 订单信息 Card */}
          <div className="bg-white rounded-[4px] w-[355px] px-4 py-3 mb-[10px]">
            <p className="text-[16px] text-[#3e3e3e] leading-[22px] mb-3" style={{ fontWeight: 700 }}>
              订单信息
            </p>
            
            <div className="space-y-2">
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">分账方案:</span>
                <span 
                  className="text-[14px] text-[#2878FF] leading-[20px] flex-1 cursor-pointer hover:underline" 
                  onClick={() => setShowRuleDetail(true)}
                >
                  {detailData.commissionPlan}
                </span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">收银时间:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.cashierTime}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">销售交易订单号:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.salesOrderNumber}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">上游交易订单号:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.upstreamOrderNumber}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">订单金额(元):</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.orderAmount}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">订单类型:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.orderType}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">支付方式:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.paymentMethod}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">交易状态:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.transactionStatus}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">落单号:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.billNumber}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">下单时间:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.orderTime}</span>
              </div>
            </div>
          </div>

          {/* 分账信息 Card */}
          <div className="bg-white rounded-[4px] w-[355px] px-4 py-3 mb-[10px]">
            <p className="text-[16px] text-[#3e3e3e] leading-[22px] mb-3" style={{ fontWeight: 700 }}>
              分账信息
            </p>
            
            <div className="space-y-2">
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">分账时间:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.commissionTime}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">分账金额:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.commissionAmount}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">分账状态:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.commissionStatus}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">商户分账订单号:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.merchantCommissionOrderNumber}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">分账发起方:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.commissionInitiator}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">结算门店:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.settlementStore}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">账期时间:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.accountPeriodTime}</span>
              </div>
            </div>
          </div>

          {/* 账单信息 Card */}
          <div className="bg-white rounded-[4px] w-[355px] px-4 py-3 mb-[10px]">
            <p className="text-[16px] text-[#3e3e3e] leading-[22px] mb-3" style={{ fontWeight: 700 }}>
              账单信息
            </p>
            
            <div className="space-y-2">
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">关联账单号:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.relatedBillNumber}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">账单类型:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.billType}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">分账接收方名称:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.commissionReceiverName}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">分账接收方账号:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.commissionReceiverAccount}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">分账接收方支付机构:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.commissionReceiverInstitution}</span>
              </div>
              <div className="flex items-start">
                <span className="text-[14px] text-[#818181] leading-[20px] w-[120px]">商户号:</span>
                <span className="text-[14px] text-[#3e3e3e] leading-[20px] flex-1">{detailData.merchantNumber}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 分账规则详情页 */}
      {showRuleDetail && (
        <CommissionRuleDetailPage
          onBack={() => setShowRuleDetail(false)}
        />
      )}
    </>
  );
}