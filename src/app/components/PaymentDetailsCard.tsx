import { ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface PaymentDetailsCardProps {
  receivedAmount: string;
  pendingAmount: string;
}

interface PaymentRecord {
  id: number;
  paymentType: string;
  paymentMethod: string;
  amount: string;
  transactionNumber: string;
  paymentAccount: string;
  receivingAccount: string;
  status: string;
  operator: string;
  operationTime: string;
  remark: string;
}

export default function PaymentDetailsCard({ 
  receivedAmount = '3458.00', 
  pendingAmount = '0.00' 
}: PaymentDetailsCardProps) {
  const [expandedRecords, setExpandedRecords] = useState<Set<number>>(new Set());

  const toggleRecord = (id: number) => {
    const newExpanded = new Set(expandedRecords);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRecords(newExpanded);
  };

  // Mock payment records data
  const paymentRecords: PaymentRecord[] = [
    {
      id: 1,
      paymentType: '在线支付',
      paymentMethod: '自动分账',
      amount: '2000.00',
      transactionNumber: '-',
      paymentAccount: '7834567899',
      receivingAccount: '7834567899',
      status: '待支付',
      operator: '张元伟',
      operationTime: '2022.11.27 12:00',
      remark: '分账失败，原因:超出原超出原因'
    },
    {
      id: 2,
      paymentType: '线下结算',
      paymentMethod: '支付宝',
      amount: '2500.00',
      transactionNumber: 'FZ20220101122200002',
      paymentAccount: '3634567894',
      receivingAccount: '3634567899',
      status: '已支付',
      operator: '王受之',
      operationTime: '2022.11.27 15:00',
      remark: '-'
    },
    {
      id: 3,
      paymentType: '在线支付',
      paymentMethod: '微信支付',
      amount: '2500.00',
      transactionNumber: 'FZ20220101122200002',
      paymentAccount: '3634567899',
      receivingAccount: '3634567899',
      status: '已支付',
      operator: '王受之',
      operationTime: '2022.11.27 15:00',
      remark: '-'
    }
  ];

  return (
    <div className="bg-white rounded-[4px] w-[355px]">
      <div className="p-[14px]">
        {/* Header */}
        <div className="mb-3">
          <h2 className="text-[15px] text-[#3e3e3e]" style={{ fontWeight: 700 }}>支付明细</h2>
        </div>

        {/* Summary Section */}
        <div className="flex items-center gap-6 mb-4">
          <div className="flex items-center gap-1">
            <span className="text-[12px] text-[#818181]">账单实收金额：</span>
            <span className="text-[14px] text-[#3e3e3e]" style={{ fontWeight: 700 }}>¥{receivedAmount}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[12px] text-[#818181]">待支付金额：</span>
            <span className="text-[14px] text-[#3e3e3e]" style={{ fontWeight: 700 }}>¥{pendingAmount}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[0.5px] bg-[#f0f0f0] my-3"></div>

        {/* Payment Records */}
        <div className="space-y-0">
          {paymentRecords.map((record, index) => (
            <div key={record.id} className={`${index !== 0 ? 'border-t border-[#f0f0f0]' : ''} pt-3 pb-3`}>
              {/* Expandable Header */}
              <button
                onClick={() => toggleRecord(record.id)}
                className="w-full flex items-start justify-between"
              >
                <div className="flex items-start gap-2 flex-1">
                  <div className="mt-0.5">
                    {expandedRecords.has(record.id) ? (
                      <ChevronDown size={12} className="text-[#3e3e3e]" />
                    ) : (
                      <ChevronRight size={12} className="text-[#3e3e3e]" />
                    )}
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] text-[#3e3e3e]" style={{ fontWeight: 700 }}>
                        {record.paymentType}
                      </span>
                      <span className="text-[13px] text-[#3e3e3e]">
                        {record.paymentMethod}
                      </span>
                    </div>
                    <span className="text-[12px] text-[#818181]">
                      {record.operationTime}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[15px] text-[#3e3e3e]" style={{ fontWeight: 700 }}>
                    ¥{record.amount}
                  </span>
                  <span className={`text-[12px] ${record.status === '已支付' ? 'text-[#52c41a]' : 'text-[#ff4d4f]'}`}>
                    {record.status}
                  </span>
                </div>
              </button>

              {/* Expanded Details */}
              {expandedRecords.has(record.id) && (
                <div className="ml-6 mt-3 space-y-2 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-[#818181]">支付交易号</span>
                    <span className="text-[#3e3e3e]">{record.transactionNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#818181]">支付账户</span>
                    <span className="text-[#3e3e3e]">{record.paymentAccount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#818181]">收款账户</span>
                    <span className="text-[#3e3e3e]">{record.receivingAccount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#818181]">操作人</span>
                    <span className="text-[#3e3e3e]">{record.operator}</span>
                  </div>
                  {record.remark !== '-' && (
                    <div className="flex justify-between">
                      <span className="text-[#818181]">备注</span>
                      <span className="text-[#3e3e3e] text-right flex-1 ml-4">{record.remark}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}