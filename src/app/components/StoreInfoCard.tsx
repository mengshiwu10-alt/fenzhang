import Tag from './Tag';

interface StoreInfoCardProps {
  store: string;
  billNumber: string;
  status: string;
  billType: string;
  direction: string;
  storeAccount: string;
  paymentAccount: string;
  receivingAccount: string;
  rule?: string;
  onRuleClick?: () => void;
}

export default function StoreInfoCard({
  store,
  billNumber,
  status,
  billType,
  direction,
  storeAccount,
  paymentAccount,
  receivingAccount,
  rule,
  onRuleClick
}: StoreInfoCardProps) {
  return (
    <div className="bg-white w-full">
      <div className="p-[14px]">
        <p className="text-[15px] text-[#3e3e3e] mb-3" style={{ fontWeight: 700 }}>结算门店：{store}</p>
        
        {/* Additional Info */}
        <div className="space-y-[2px]">
          {rule && (
            <p className="text-[12px]">
              <span className="text-[#818181]">分账规则: </span>
              <span 
                className="text-[#2878FF] cursor-pointer hover:underline"
                onClick={(e) => {
                  e.stopPropagation();
                  onRuleClick?.();
                }}
              >
                {rule}
              </span>
            </p>
          )}
          <p className="text-[12px]">
            <span className="text-[#818181]">结算方向: </span>
            <span className="text-[#3e3e3e]">{direction}</span>
          </p>
          <p className="text-[12px]">
            <span className="text-[#818181]">门店账号: </span>
            <span className="text-[#3e3e3e]">{storeAccount}</span>
          </p>
          <p className="text-[12px]">
            <span className="text-[#818181]">付款账户: </span>
            <span className="text-[#3e3e3e]">{paymentAccount}</span>
          </p>
          <p className="text-[12px]">
            <span className="text-[#818181]">收款账户: </span>
            <span className="text-[#3e3e3e]">{receivingAccount}</span>
          </p>
        </div>
      </div>
    </div>
  );
}