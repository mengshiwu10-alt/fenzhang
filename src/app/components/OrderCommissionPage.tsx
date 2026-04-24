import { useState } from 'react';
import NavigationBar from './NavigationBar';
import SimpleTabBar from './SimpleTabBar';
import CommissionCard from './CommissionCard';
import OnlinePaymentCard from './OnlinePaymentCard';
import OnlinePaymentDetailPage from './OnlinePaymentDetailPage';
import AllCommissionDetailPage from './AllCommissionDetailPage';
import CommissionRuleDetailPage from './CommissionRuleDetailPage';

interface OrderCommissionPageProps {
  onBack?: () => void;
}

export default function OrderCommissionPage({ onBack }: OrderCommissionPageProps) {
  const [activeTab, setActiveTab] = useState<string>('all_commission');
  const [selectedPaymentDetail, setSelectedPaymentDetail] = useState<number | null>(null);
  const [selectedCommissionDetail, setSelectedCommissionDetail] = useState<number | null>(null);
  const [showRuleDetail, setShowRuleDetail] = useState(false);

  // Mock data for commission orders
  const commissionOrders = [
    {
      id: 1,
      commissionPlan: '啡尝解忧12家店 分成比例5%',
      cashierTime: '2025.12.17 14:32:15',
      orderType: '消费',
      orderTypeColor: 'completed' as const,
      transactionStatus: '已结算',
      transactionStatusColor: 'completed' as const,
      merchantActualAmount: '285.00',
      commissionAmount: '15.00',
      settlementStore: '啡尝解忧(西万达店)',
      // 详情页字段
      salesOrderNumber: 'SO2025121714321500001',
      upstreamOrderNumber: 'WX2025121714321500001',
      orderAmount: '300.00',
      paymentMethod: '微信支付',
      billNumber: 'BN2025121714321500001',
      orderTime: '2025.12.17 14:30:00',
      commissionTime: '2025.12.17 14:35:20',
      merchantCommissionOrderNumber: 'MCO2025121714352000001',
      commissionInitiator: '总部',
      accountPeriodTime: '2025.12.17-2025.12.31',
      relatedBillNumber: 'LABI176590613746940480',
      billType: '应收账单',
      commissionReceiverName: '啡尝解忧总部',
      commissionReceiverAccount: '6217001234567890123',
      commissionReceiverInstitution: '微信支付',
      merchantNumber: 'MCH1234567890'
    },
    {
      id: 2,
      commissionPlan: '啡尝解忧12家店 分成比例5%',
      cashierTime: '2025.12.16 10:15:30',
      orderType: '消费',
      orderTypeColor: 'completed' as const,
      transactionStatus: '已结算',
      transactionStatusColor: 'completed' as const,
      merchantActualAmount: '190.00',
      commissionAmount: '10.00',
      settlementStore: '啡尝解忧(西万达店)',
      salesOrderNumber: 'SO2025121610153000002',
      upstreamOrderNumber: 'ALI2025121610153000002',
      orderAmount: '200.00',
      paymentMethod: '支付宝',
      billNumber: 'BN2025121610153000002',
      orderTime: '2025.12.16 10:12:00',
      commissionTime: '2025.12.16 10:18:45',
      merchantCommissionOrderNumber: 'MCO2025121610184500002',
      commissionInitiator: '总部',
      accountPeriodTime: '2025.12.16-2025.12.31',
      relatedBillNumber: 'LABI176590613746940481',
      billType: '应收账单',
      commissionReceiverName: '啡尝解忧总部',
      commissionReceiverAccount: '6217001234567890123',
      commissionReceiverInstitution: '支付宝',
      merchantNumber: 'MCH1234567890'
    },
    {
      id: 3,
      commissionPlan: '啡尝解忧12家店 分成比例5%',
      cashierTime: '2025.12.15 16:45:20',
      orderType: '退款',
      orderTypeColor: 'failed' as const,
      transactionStatus: '待结算',
      transactionStatusColor: 'pending' as const,
      merchantActualAmount: '-95.00',
      commissionAmount: '-5.00',
      settlementStore: '啡尝解忧(西万达店)',
      salesOrderNumber: 'SO2025121516452000003',
      upstreamOrderNumber: 'WX2025121516452000003',
      orderAmount: '-100.00',
      paymentMethod: '微信支付',
      billNumber: 'BN2025121516452000003',
      orderTime: '2025.12.15 16:43:00',
      commissionTime: '2025.12.15 16:50:10',
      merchantCommissionOrderNumber: 'MCO2025121516501000003',
      commissionInitiator: '总部',
      accountPeriodTime: '2025.12.15-2025.12.31',
      relatedBillNumber: 'LABI176590613746940482',
      billType: '应收账单',
      commissionReceiverName: '啡尝解忧总部',
      commissionReceiverAccount: '6217001234567890123',
      commissionReceiverInstitution: '微信支付',
      merchantNumber: 'MCH1234567890'
    },
    {
      id: 4,
      commissionPlan: '啡尝解忧12家店 分成比例5%',
      cashierTime: '2025.12.14 09:20:45',
      orderType: '消费',
      orderTypeColor: 'completed' as const,
      transactionStatus: '已结算',
      transactionStatusColor: 'completed' as const,
      merchantActualAmount: '456.50',
      commissionAmount: '24.03',
      settlementStore: '啡尝解忧(西万达店)',
      salesOrderNumber: 'SO2025121409204500004',
      upstreamOrderNumber: 'ALI2025121409204500004',
      orderAmount: '480.53',
      paymentMethod: '支付宝',
      billNumber: 'BN2025121409204500004',
      orderTime: '2025.12.14 09:18:00',
      commissionTime: '2025.12.14 09:25:30',
      merchantCommissionOrderNumber: 'MCO2025121409253000004',
      commissionInitiator: '总部',
      accountPeriodTime: '2025.12.14-2025.12.31',
      relatedBillNumber: 'LABI176590613746940483',
      billType: '应收账单',
      commissionReceiverName: '啡尝解忧总部',
      commissionReceiverAccount: '6217001234567890123',
      commissionReceiverInstitution: '支付宝',
      merchantNumber: 'MCH1234567890'
    },
    {
      id: 5,
      commissionPlan: '啡尝解忧12家店 分成比例5%',
      cashierTime: '2025.12.13 18:55:10',
      orderType: '消费',
      orderTypeColor: 'completed' as const,
      transactionStatus: '已结算',
      transactionStatusColor: 'completed' as const,
      merchantActualAmount: '123.00',
      commissionAmount: '6.47',
      settlementStore: '啡尝解忧(西万达店)',
      salesOrderNumber: 'SO2025121318551000005',
      upstreamOrderNumber: 'WX2025121318551000005',
      orderAmount: '129.47',
      paymentMethod: '微信支付',
      billNumber: 'BN2025121318551000005',
      orderTime: '2025.12.13 18:52:00',
      commissionTime: '2025.12.13 19:00:25',
      merchantCommissionOrderNumber: 'MCO2025121319002500005',
      commissionInitiator: '总部',
      accountPeriodTime: '2025.12.13-2025.12.31',
      relatedBillNumber: 'LABI176590613746940484',
      billType: '应收账单',
      commissionReceiverName: '啡尝解忧总部',
      commissionReceiverAccount: '6217001234567890123',
      commissionReceiverInstitution: '微信支付',
      merchantNumber: 'MCH1234567890'
    }
  ];

  // Mock data for online payment details
  const onlinePaymentDetails = [
    {
      id: 1,
      commissionTime: '2025.12.17 14:35:20',
      commissionStatus: '已分账',
      commissionStatusColor: 'completed' as const,
      commissionPlan: '啡尝解忧12家店 分成比例5%',
      cashierTime: '2025.12.17 14:32:15',
      paymentMethod: '微信支付',
      transactionStatus: '已结算',
      orderAmount: '285.00',
      commissionAmount: '15.00',
      // 详情页字段
      salesOrderNumber: 'SO2025121714321500001',
      upstreamOrderNumber: 'WX2025121714321500001',
      orderType: '消费',
      billNumber: 'BN2025121714321500001',
      orderTime: '2025.12.17 14:30:00',
      merchantCommissionOrderNumber: 'MCO2025121714352000001',
      commissionInitiator: '总部',
      settlementStore: '啡尝解忧(西万达店)',
      accountPeriodTime: '2025.12.17-2025.12.31',
      relatedBillNumber: 'LABI176590613746940480',
      billType: '应收账单',
      commissionReceiverName: '啡尝解忧总部',
      commissionReceiverAccount: '6217001234567890123',
      commissionReceiverInstitution: '微信支付',
      merchantNumber: 'MCH1234567890'
    },
    {
      id: 2,
      commissionTime: '2025.12.16 10:18:45',
      commissionStatus: '已分账',
      commissionStatusColor: 'completed' as const,
      commissionPlan: '啡尝解忧12家店 分成比例5%',
      cashierTime: '2025.12.16 10:15:30',
      paymentMethod: '支付宝',
      transactionStatus: '已结算',
      orderAmount: '190.00',
      commissionAmount: '10.00',
      salesOrderNumber: 'SO2025121610153000002',
      upstreamOrderNumber: 'ALI2025121610153000002',
      orderType: '消费',
      billNumber: 'BN2025121610153000002',
      orderTime: '2025.12.16 10:12:00',
      merchantCommissionOrderNumber: 'MCO2025121610184500002',
      commissionInitiator: '总部',
      settlementStore: '啡尝解忧(西万达店)',
      accountPeriodTime: '2025.12.16-2025.12.31',
      relatedBillNumber: 'LABI176590613746940481',
      billType: '应收账单',
      commissionReceiverName: '啡尝解忧总部',
      commissionReceiverAccount: '6217001234567890123',
      commissionReceiverInstitution: '支付宝',
      merchantNumber: 'MCH1234567890'
    },
    {
      id: 3,
      commissionTime: '2025.12.15 16:50:10',
      commissionStatus: '待分账',
      commissionStatusColor: 'pending' as const,
      commissionPlan: '啡尝解忧12家店 分成比例5%',
      cashierTime: '2025.12.15 16:45:20',
      paymentMethod: '微信支付',
      transactionStatus: '待结算',
      orderAmount: '95.00',
      commissionAmount: '5.00',
      salesOrderNumber: 'SO2025121516452000003',
      upstreamOrderNumber: 'WX2025121516452000003',
      orderType: '消费',
      billNumber: 'BN2025121516452000003',
      orderTime: '2025.12.15 16:43:00',
      merchantCommissionOrderNumber: 'MCO2025121516501000003',
      commissionInitiator: '总部',
      settlementStore: '啡尝解忧(西万达店)',
      accountPeriodTime: '2025.12.15-2025.12.31',
      relatedBillNumber: 'LABI176590613746940482',
      billType: '应收账单',
      commissionReceiverName: '啡尝解忧总部',
      commissionReceiverAccount: '6217001234567890123',
      commissionReceiverInstitution: '微信支付',
      merchantNumber: 'MCH1234567890'
    },
    {
      id: 4,
      commissionTime: '2025.12.14 09:25:30',
      commissionStatus: '已分账',
      commissionStatusColor: 'completed' as const,
      commissionPlan: '啡尝解忧12家店 分成比例5%',
      cashierTime: '2025.12.14 09:20:45',
      paymentMethod: '支付宝',
      transactionStatus: '已结算',
      orderAmount: '456.50',
      commissionAmount: '24.03',
      salesOrderNumber: 'SO2025121409204500004',
      upstreamOrderNumber: 'ALI2025121409204500004',
      orderType: '消费',
      billNumber: 'BN2025121409204500004',
      orderTime: '2025.12.14 09:18:00',
      merchantCommissionOrderNumber: 'MCO2025121409253000004',
      commissionInitiator: '总部',
      settlementStore: '啡尝解忧(西万达店)',
      accountPeriodTime: '2025.12.14-2025.12.31',
      relatedBillNumber: 'LABI176590613746940483',
      billType: '应收账单',
      commissionReceiverName: '啡尝解忧总部',
      commissionReceiverAccount: '6217001234567890123',
      commissionReceiverInstitution: '支付宝',
      merchantNumber: 'MCH1234567890'
    },
    {
      id: 5,
      commissionTime: '2025.12.13 19:00:25',
      commissionStatus: '已分账',
      commissionStatusColor: 'completed' as const,
      commissionPlan: '啡尝解忧12家店 分成比例5%',
      cashierTime: '2025.12.13 18:55:10',
      paymentMethod: '微信支付',
      transactionStatus: '已结算',
      orderAmount: '123.00',
      commissionAmount: '6.47',
      salesOrderNumber: 'SO2025121318551000005',
      upstreamOrderNumber: 'WX2025121318551000005',
      orderType: '消费',
      billNumber: 'BN2025121318551000005',
      orderTime: '2025.12.13 18:52:00',
      merchantCommissionOrderNumber: 'MCO2025121319002500005',
      commissionInitiator: '总部',
      settlementStore: '啡尝解忧(西万达店)',
      accountPeriodTime: '2025.12.13-2025.12.31',
      relatedBillNumber: 'LABI176590613746940484',
      billType: '应收账单',
      commissionReceiverName: '啡尝解忧总部',
      commissionReceiverAccount: '6217001234567890123',
      commissionReceiverInstitution: '微信支付',
      merchantNumber: 'MCH1234567890'
    }
  ];

  const tabs = [
    { id: 'all_commission', label: '全部抽佣' },
    { id: 'online_payment', label: '在线支付明细' }
  ];

  return (
    <div className="min-h-screen bg-[#2a2a2a]">
      {/* Header */}
      <div className="sticky top-0 z-10">
        <div className="max-w-[375px] mx-auto h-[44px] bg-white">
          <NavigationBar title="订单分账明细" onBack={onBack} />
        </div>
        {/* Tab Bar */}
        <div className="max-w-[375px] mx-auto">
          <SimpleTabBar 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
            tabs={tabs}
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[375px] mx-auto px-[16px] py-[10px] bg-[#f5f5f5] min-h-screen">
        {activeTab === 'all_commission' ? (
          /* All Commission List */
          <div className="flex flex-col gap-3 items-center">
            {commissionOrders.map((order) => (
              <CommissionCard
                key={order.id}
                commissionPlan={order.commissionPlan}
                cashierTime={order.cashierTime}
                orderType={order.orderType}
                orderTypeColor={order.orderTypeColor}
                transactionStatus={order.transactionStatus}
                transactionStatusColor={order.transactionStatusColor}
                commissionAmount={order.commissionAmount}
                settlementStore={order.settlementStore}
                accountPeriodTime={order.accountPeriodTime}
                onClick={() => setSelectedCommissionDetail(order.id)}
              />
            ))}
          </div>
        ) : (
          /* Online Payment Detail */
          <div className="flex flex-col gap-3 items-center">
            {onlinePaymentDetails.map((detail) => (
              <OnlinePaymentCard
                key={detail.id}
                commissionTime={detail.commissionTime}
                commissionStatus={detail.commissionStatus}
                commissionStatusColor={detail.commissionStatusColor}
                commissionPlan={detail.commissionPlan}
                cashierTime={detail.cashierTime}
                paymentMethod={detail.paymentMethod}
                transactionStatus={detail.transactionStatus}
                orderAmount={detail.orderAmount}
                commissionAmount={detail.commissionAmount}
                onClick={() => setSelectedPaymentDetail(detail.id)}
                onPlanClick={() => setShowRuleDetail(true)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Online Payment Detail Page */}
      {selectedPaymentDetail !== null && onlinePaymentDetails.find(d => d.id === selectedPaymentDetail) && (
        <OnlinePaymentDetailPage
          onBack={() => setSelectedPaymentDetail(null)}
          detailData={{
            commissionPlan: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.commissionPlan,
            cashierTime: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.cashierTime,
            salesOrderNumber: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.salesOrderNumber,
            upstreamOrderNumber: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.upstreamOrderNumber,
            orderAmount: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.orderAmount,
            orderType: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.orderType,
            paymentMethod: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.paymentMethod,
            transactionStatus: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.transactionStatus,
            billNumber: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.billNumber,
            orderTime: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.orderTime,
            commissionTime: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.commissionTime,
            commissionAmount: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.commissionAmount,
            commissionStatus: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.commissionStatus,
            merchantCommissionOrderNumber: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.merchantCommissionOrderNumber,
            commissionInitiator: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.commissionInitiator,
            settlementStore: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.settlementStore,
            accountPeriodTime: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.accountPeriodTime,
            relatedBillNumber: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.relatedBillNumber,
            billType: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.billType,
            commissionReceiverName: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.commissionReceiverName,
            commissionReceiverAccount: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.commissionReceiverAccount,
            commissionReceiverInstitution: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.commissionReceiverInstitution,
            merchantNumber: onlinePaymentDetails.find(d => d.id === selectedPaymentDetail)!.merchantNumber
          }}
        />
      )}

      {/* All Commission Detail Page */}
      {selectedCommissionDetail !== null && commissionOrders.find(o => o.id === selectedCommissionDetail) && (
        <AllCommissionDetailPage
          onBack={() => setSelectedCommissionDetail(null)}
          detailData={{
            commissionPlan: commissionOrders.find(o => o.id === selectedCommissionDetail)!.commissionPlan,
            cashierTime: commissionOrders.find(o => o.id === selectedCommissionDetail)!.cashierTime,
            salesOrderNumber: commissionOrders.find(o => o.id === selectedCommissionDetail)!.salesOrderNumber,
            upstreamOrderNumber: commissionOrders.find(o => o.id === selectedCommissionDetail)!.upstreamOrderNumber,
            orderAmount: commissionOrders.find(o => o.id === selectedCommissionDetail)!.orderAmount,
            orderType: commissionOrders.find(o => o.id === selectedCommissionDetail)!.orderType,
            paymentMethod: commissionOrders.find(o => o.id === selectedCommissionDetail)!.paymentMethod,
            transactionStatus: commissionOrders.find(o => o.id === selectedCommissionDetail)!.transactionStatus,
            billNumber: commissionOrders.find(o => o.id === selectedCommissionDetail)!.billNumber,
            orderTime: commissionOrders.find(o => o.id === selectedCommissionDetail)!.orderTime,
            commissionTime: commissionOrders.find(o => o.id === selectedCommissionDetail)!.commissionTime,
            commissionAmount: commissionOrders.find(o => o.id === selectedCommissionDetail)!.commissionAmount,
            merchantCommissionOrderNumber: commissionOrders.find(o => o.id === selectedCommissionDetail)!.merchantCommissionOrderNumber,
            commissionInitiator: commissionOrders.find(o => o.id === selectedCommissionDetail)!.commissionInitiator,
            settlementStore: commissionOrders.find(o => o.id === selectedCommissionDetail)!.settlementStore,
            accountPeriodTime: commissionOrders.find(o => o.id === selectedCommissionDetail)!.accountPeriodTime,
            relatedBillNumber: commissionOrders.find(o => o.id === selectedCommissionDetail)!.relatedBillNumber,
            billType: commissionOrders.find(o => o.id === selectedCommissionDetail)!.billType,
            commissionReceiverName: commissionOrders.find(o => o.id === selectedCommissionDetail)!.commissionReceiverName,
            commissionReceiverAccount: commissionOrders.find(o => o.id === selectedCommissionDetail)!.commissionReceiverAccount,
            commissionReceiverInstitution: commissionOrders.find(o => o.id === selectedCommissionDetail)!.commissionReceiverInstitution,
            merchantNumber: commissionOrders.find(o => o.id === selectedCommissionDetail)!.merchantNumber
          }}
        />
      )}

      {/* Commission Rule Detail Page */}
      {showRuleDetail && (
        <CommissionRuleDetailPage
          onBack={() => setShowRuleDetail(false)}
        />
      )}
    </div>
  );
}