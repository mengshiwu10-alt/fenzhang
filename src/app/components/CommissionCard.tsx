import Tag from './Tag';

interface CommissionCardProps {
  commissionPlan: string;
  cashierTime: string;
  orderType: string;
  orderTypeColor: 'pending' | 'completed' | 'failed';
  transactionStatus: string;
  transactionStatusColor: 'pending' | 'completed' | 'failed';
  commissionAmount: string;
  settlementStore: string;
  accountPeriodTime: string;
  onClick?: () => void;
}

export default function CommissionCard({
  commissionPlan,
  cashierTime,
  orderType,
  orderTypeColor,
  transactionStatus,
  transactionStatusColor,
  commissionAmount,
  settlementStore,
  accountPeriodTime,
  onClick
}: CommissionCardProps) {
  const getTagType = (color: 'pending' | 'completed' | 'failed') => {
    switch (color) {
      case 'pending':
        return 'pending' as const;
      case 'completed':
        return 'success' as const;
      case 'failed':
        return 'error' as const;
      default:
        return 'pending' as const;
    }
  };

  return (
    <div 
      className="bg-white relative rounded-[4px] w-[355px] cursor-pointer active:opacity-80 transition-opacity"
      onClick={onClick}
    >
      <div className="w-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start p-[14px] relative w-full">
          {/* Header Section */}
          <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
            {/* Cashier Time and Status */}
            <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full">
              <p className="basis-0 grow leading-[17px] min-h-px min-w-px not-italic relative shrink-0 text-[#3e3e3e] text-[13px]" style={{ fontWeight: 700 }}>
                收银时间 {cashierTime}
              </p>
              <Tag type={getTagType(transactionStatusColor)}>{transactionStatus}</Tag>
            </div>
            
            {/* Details */}
            <div className="content-stretch flex flex-col gap-[2px] items-end leading-[16px] not-italic relative shrink-0 text-[#818181] text-[12px] w-full">
              <p className="relative shrink-0 w-full">分账方案：{commissionPlan}</p>
              <p className="relative shrink-0 w-full">结算门店：{settlementStore}</p>
              <p className="relative shrink-0 w-full">账期时间：{accountPeriodTime}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-0 relative shrink-0 w-full">
            <div className="absolute inset-[-0.5px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327 1">
                <line stroke="#F0F0F0" strokeWidth="0.5" x2="327" y1="0.25" y2="0.25" />
              </svg>
            </div>
          </div>

          {/* Amount Section */}
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
            <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px not-italic relative shrink-0">
              <p className="leading-[16px] relative shrink-0 text-[#818181] text-[12px] w-full">分账金额</p>
              <p className="leading-[20px] relative shrink-0 text-[#3e3e3e] text-[16px] w-full" style={{ fontWeight: 700 }}>{commissionAmount}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}