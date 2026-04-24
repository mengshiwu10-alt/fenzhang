import { Copy } from 'lucide-react';
import { useState } from 'react';

interface BasicInfoCardProps {
  billNumber: string;
  period: string;
  rule: string;
  ruleType: string;
  billDate: string;
  batchNumber: string;
  paymentDate: string;
  orderAmount?: string;
  onRuleTypeClick?: () => void;
}

export default function BasicInfoCard({
  billNumber,
  period,
  rule,
  ruleType,
  billDate,
  batchNumber,
  paymentDate,
  orderAmount,
  onRuleTypeClick
}: BasicInfoCardProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="bg-white rounded-[4px] w-[355px]">
      <div className="p-[14px]">
        {/* Details Grid */}
        <div className="space-y-[2px]">
          <p className="text-[12px] flex items-center justify-between">
            <span>
              <span className="text-[#818181]">账单编号: </span>
              <span className="text-[#3e3e3e] text-[12px] font-normal">{billNumber}</span>
            </span>
            <Copy 
              className="w-[14px] h-[14px] text-[#818181] cursor-pointer hover:text-[#2878FF] transition-colors flex-shrink-0 ml-[8px]"
              onClick={() => handleCopy(billNumber, 'billNumber')}
            />
          </p>
          <p className="text-[12px] flex items-center justify-between">
            <span>
              <span className="text-[#818181]">账单周期: </span>
              <span className="text-[#3e3e3e]">{period}</span>
            </span>
            <Copy 
              className="w-[14px] h-[14px] text-[#818181] cursor-pointer hover:text-[#2878FF] transition-colors flex-shrink-0 ml-[8px]"
              onClick={() => handleCopy(period, 'period')}
            />
          </p>
          <p className="text-[12px]">
            <span className="text-[#818181]">规则类型: </span>
            <span 
              className="text-[#2878FF] cursor-pointer hover:opacity-80"
              onClick={onRuleTypeClick}
            >
              {ruleType}
            </span>
          </p>
          <p className="text-[12px]">
            <span className="text-[#818181]">账单日: </span>
            <span className="text-[#3e3e3e]">{billDate}</span>
          </p>
          <p className="text-[12px]">
            <span className="text-[#818181]">支付日: </span>
            <span className="text-[#3e3e3e]">{paymentDate}</span>
          </p>
          <p className="text-[12px]">
            <span className="text-[#818181]">批次号: </span>
            <span className="text-[#3e3e3e]">{batchNumber}</span>
          </p>
          {orderAmount && (
            <p className="text-[12px]">
              <span className="text-[#818181]">订单金额: </span>
              <span className="text-[#3e3e3e]">{orderAmount}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}