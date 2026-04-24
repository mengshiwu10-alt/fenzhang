import Tag from './Tag';

interface BillCardProps {
  date: string;
  status: string;
  statusColor: 'pending' | 'completed' | 'failed';
  period: string;
  scenarioType: string;
  billType: string;
  rule: string;
  store: string;
  accountNumber: string;
  paymentTime: string;
  direction: string;
  amountDue: string;
  amountPaid: string;
  onClick?: () => void;
  onRuleClick?: () => void;
}

export default function BillCard({
  date,
  status,
  statusColor,
  period,
  scenarioType,
  billType,
  rule,
  store,
  accountNumber,
  paymentTime,
  direction,
  amountDue,
  amountPaid,
  onClick,
  onRuleClick
}: BillCardProps) {
  const getTagType = () => {
    switch (statusColor) {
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
        <div className="content-stretch flex flex-col items-start p-[14px] relative w-full">
          {/* Header Section */}
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full mb-[8px]">
            {/* Tags Row */}
            <div className="flex gap-[5px] items-center justify-between w-full">
              <div className="flex gap-[5px] items-center">
                <Tag type="outline">{scenarioType}</Tag>
                <Tag type="outline">{billType}</Tag>
              </div>
              <Tag type={getTagType()}>{status}</Tag>
            </div>
            
            {/* Store Name as Primary Title */}
            <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full mt-[8px]">
              <p className="basis-0 grow leading-[17px] min-h-px min-w-px not-italic relative shrink-0 text-[#3e3e3e] text-[13px]" style={{ fontWeight: 700 }}>
                结算门店：{store}
              </p>
            </div>
            
            {/* Account Number */}
            <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full mt-[2px]">
              <p className="basis-0 grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#818181] text-[12px]">
                银豹账号：{accountNumber}
              </p>
            </div>
            
            {/* Commission Rule */}
            <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full mt-[2px]">
              <p className="basis-0 grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#818181] text-[12px]">
                分账规则：
                <span 
                  className="text-[#2878FF] cursor-pointer hover:opacity-80"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRuleClick?.();
                  }}
                >
                  {rule}
                </span>
              </p>
            </div>
            
            {/* Direction */}
            <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full mt-[2px]">
              <p className="basis-0 grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[#818181] text-[12px]">
                结算方向：{direction}
              </p>
            </div>
            
            {/* Details */}
            <div className="content-stretch flex flex-col gap-[2px] items-end leading-[16px] not-italic relative shrink-0 text-[#818181] text-[12px] w-full mt-[2px]">
              <p className="relative shrink-0 w-full font-[PingFang_TC] whitespace-nowrap">账期时间：{period}（账单日：{date}）</p>
              <p className="relative shrink-0 w-full">支付时间：{paymentTime}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-0 relative shrink-0 w-full mb-[8px]">
            <div className="absolute inset-[-0.5px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327 1">
                <line stroke="#F0F0F0" strokeWidth="0.5" x2="327" y1="0.25" y2="0.25" />
              </svg>
            </div>
          </div>

          {/* Amount Section */}
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
            <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px not-italic relative shrink-0">
              <p className="leading-[16px] relative shrink-0 text-[#818181] text-[12px] w-full">账单应付</p>
              <p className="leading-[20px] relative shrink-0 text-[#3e3e3e] text-[16px] w-full" style={{ fontWeight: 700 }}>{amountDue}</p>
            </div>
            <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px not-italic relative shrink-0">
              <p className="leading-[16px] relative shrink-0 text-[#818181] text-[12px] w-full">账单实付</p>
              <p className="leading-[20px] relative shrink-0 text-[#3e3e3e] text-[16px] w-full" style={{ fontWeight: 700 }}>{amountPaid}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}