import { ChevronLeft } from 'lucide-react';
import StoreInfoCard from './StoreInfoCard';
import BasicInfoCard from './BasicInfoCard';
import PaymentDetailCard from './PaymentDetailCard';
import PaymentDetailsCard from './PaymentDetailsCard';
import OperationLogCard from './OperationLogCard';
import Tag from './Tag';

interface BillDetailPageProps {
  onClose: () => void;
  billData: {
    store: string;
    billNumber: string;
    status: string;
    billType: string;
    scenarioType: string;
    direction: string;
    storeAccount: string;
    paymentAccount: string;
    receivingAccount: string;
    period: string;
    rule: string;
    ruleType: string;
    billDate: string;
    batchNumber: string;
    paymentDate: string;
    orderAmount?: string;
  };
  paymentDetail: {
    actualAmount: string;
    billAmount: string;
    fee: string;
    adjustmentAmount: string;
  };
  onRuleClick?: () => void;
}

export default function BillDetailPage({ onClose, billData, paymentDetail, onRuleClick }: BillDetailPageProps) {
  // Determine tag type based on status
  const getStatusTagType = () => {
    if (billData.status === '支付完成' || billData.status === '支付成功') return 'success' as const;
    if (billData.status === '待支付' || billData.status === '待下发' || billData.status === '待确认') return 'pending' as const;
    return 'error' as const;
  };

  return (
    <div className="fixed inset-0 bg-[#2a2a2a] z-50 overflow-y-auto">
      <div className="max-w-[375px] mx-auto min-h-screen bg-[#f5f5f5]">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white">
          <div className="h-[44px] flex items-center justify-between px-4">
            <button onClick={onClose} className="p-1">
              <ChevronLeft className="w-5 h-5 text-[#3e3e3e]" />
            </button>
            <h1 className="text-[17px] text-[#3e3e3e]" style={{ fontWeight: 600 }}>账单详情</h1>
            <div className="w-7"></div> {/* Spacer for centering */}
          </div>
          
          {/* Tags Row */}
          <div className="px-[16px] pb-3 py-[0px]">
            <div className="flex gap-[5px] items-center">
              <Tag type="outline">{billData.scenarioType}</Tag>
              <Tag type="outline">{billData.billType}</Tag>
              <Tag type={getStatusTagType()}>{billData.status}</Tag>
            </div>
          </div>
        </div>

        {/* Fixed Store Info Card */}
        <div className="sticky top-[44px] z-10 bg-[#f5f5f5]">
          <div className="bg-white w-full">
            <StoreInfoCard 
              store={billData.store}
              billNumber={billData.billNumber}
              status={billData.status}
              billType={billData.billType}
              direction={billData.direction}
              storeAccount={billData.storeAccount}
              paymentAccount={billData.paymentAccount}
              receivingAccount={billData.receivingAccount}
              rule={billData.rule}
              onRuleClick={onRuleClick}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-[10px] flex flex-col items-center">
          <BasicInfoCard 
            billNumber={billData.billNumber}
            period={billData.period}
            rule={billData.rule}
            ruleType={billData.ruleType}
            billDate={billData.billDate}
            batchNumber={billData.batchNumber}
            paymentDate={billData.paymentDate}
            orderAmount={billData.orderAmount}
            onRuleTypeClick={onRuleClick}
          />
          <div className="h-3"></div>
          <PaymentDetailCard {...paymentDetail} />
          <div className="h-3"></div>
          <PaymentDetailsCard {...paymentDetail} />
          <div className="h-3"></div>
          <OperationLogCard />
        </div>
      </div>
    </div>
  );
}