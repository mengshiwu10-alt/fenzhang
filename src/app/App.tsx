import BillCard from './components/BillCard';
import NavigationBar from './components/NavigationBar';
import BillDetailPage from './components/BillDetailPage';
import FilterBar from './components/FilterBar';
import SimpleTabBar from './components/SimpleTabBar';
import OrderCommissionPage from './components/OrderCommissionPage';
import CommissionRuleDetailPage from './components/CommissionRuleDetailPage';
import { useState } from 'react';

type PageType = 'entry' | 'bill_management' | 'order_commission';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('entry');
  const [selectedBill, setSelectedBill] = useState<number | null>(null);
  const [showRuleDetail, setShowRuleDetail] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  // Define tabs for SimpleTabBar
  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'payable', label: '应付账单' },
    { id: 'receivable', label: '应收账单' }
  ];

  // Mock data for multiple bills
  const bills = [
    {
      id: 1,
      date: '2025.05.19',
      status: '待支付',
      statusColor: 'pending' as const,
      billStatus: 'pending_payment' as const,
      period: '2025.05.18-2025.05.18',
      scenarioType: '储值分账',
      rule: '储值分账跨账期退款/退货',
      store: '银豹支付测试门店',
      accountNumber: 'yinbao_123456',
      paymentTime: '2025.05.18 14:25:36',
      direction: '门店到总部',
      amountDue: '99.00',
      amountPaid: '-',
      // Detail page data
      detailStore: '啡尝解忧(西万达店)',
      billNumber: 'LABI176590613746940480',
      detailStatus: '支付完成',
      billType: '应收账单',
      detailPeriod: '2025.12.16-2025.12.16',
      detailRule: '啡尝解忧12家店 分成比例5%',
      ruleType: '门店分账',
      billDate: '2025.12.17',
      batchNumber: 'LABA176590613617240026',
      paymentDate: '2025.12.17 09:15:22',
      detailDirection: '门店支付给总部',
      storeAccount: '6217001234567890123',
      paymentAccount: '微信(589899824)',
      receivingAccount: '微信(589899824)',
      orderAmount: '1580.00',
      // Payment detail data
      actualAmount: '15.69',
      billAmount: '15.69',
      fee: '0',
      adjustmentAmount: '0'
    },
    {
      id: 2,
      date: '2025.05.12',
      status: '支付成功',
      statusColor: 'completed' as const,
      billStatus: 'payment_success' as const,
      period: '2025.05.11-2025.05.11',
      scenarioType: '门店分账',
      rule: '储值分账跨账期退款/退货',
      store: '银豹支付测试门店',
      accountNumber: 'yinbao_123456',
      paymentTime: '2025.05.11 16:48:15',
      direction: '门店到总部',
      amountDue: '268.50',
      amountPaid: '268.50',
      detailStore: '啡尝解忧(西万达店)',
      billNumber: 'LABI176590613746940481',
      detailStatus: '支付完成',
      billType: '应付账单',
      detailPeriod: '2025.12.16-2025.12.16',
      detailRule: '啡尝解忧12家店 分成比例5%',
      ruleType: '门店分账',
      billDate: '2025.12.17',
      batchNumber: 'LABA176590613617240027',
      paymentDate: '2025.12.17 11:33:08',
      detailDirection: '总部支付给门店',
      storeAccount: '6217001234567890123',
      paymentAccount: '微信(589899824)',
      receivingAccount: '微信(589899824)',
      actualAmount: '268.50',
      billAmount: '268.50',
      fee: '0',
      adjustmentAmount: '0'
    },
    {
      id: 3,
      date: '2025.05.08',
      status: '支付成功',
      statusColor: 'completed' as const,
      billStatus: 'payment_success' as const,
      period: '2025.05.07-2025.05.07',
      scenarioType: '总部分账',
      rule: '储值分账跨账期退款/退货',
      store: '银豹支付测试门店',
      accountNumber: 'yinbao_123456',
      paymentTime: '2025.05.07 10:22:47',
      direction: '门店到总部',
      amountDue: '156.00',
      amountPaid: '156.00',
      detailStore: '啡尝解忧(西万达店)',
      billNumber: 'LABI176590613746940482',
      detailStatus: '支付完成',
      billType: '应收账单',
      detailPeriod: '2025.12.16-2025.12.16',
      detailRule: '啡尝解忧12家店 分成比例5%',
      ruleType: '门店分账',
      billDate: '2025.12.17',
      batchNumber: 'LABA176590613617240028',
      paymentDate: '2025.12.17 15:42:56',
      detailDirection: '门店支付给总部',
      storeAccount: '6217001234567890123',
      paymentAccount: '微信(589899824)',
      receivingAccount: '微信(589899824)',
      actualAmount: '156.00',
      billAmount: '156.00',
      fee: '0',
      adjustmentAmount: '0'
    },
    {
      id: 4,
      date: '2025.05.06',
      status: '待下发',
      statusColor: 'pending' as const,
      billStatus: 'pending_issue' as const,
      period: '2025.05.05-2025.05.05',
      scenarioType: '商品分账',
      rule: '储值分账跨账期退款/退货',
      store: '银豹支付测试门店',
      accountNumber: 'yinbao_123456',
      paymentTime: '2025.05.05 13:56:41',
      direction: '门店到总部',
      amountDue: '188.00',
      amountPaid: '188.00',
      detailStore: '啡尝解忧(西万达店)',
      billNumber: 'LABI176590613746940483',
      detailStatus: '待下发',
      billType: '应付账单',
      detailPeriod: '2025.12.16-2025.12.16',
      detailRule: '啡尝解忧12家店 分成比例5%',
      ruleType: '门店分账',
      billDate: '2025.12.17',
      batchNumber: 'LABA176590613617240029',
      paymentDate: '2025.12.17 08:27:14',
      detailDirection: '总部支付给门店',
      storeAccount: '6217001234567890123',
      paymentAccount: '微信(589899824)',
      receivingAccount: '微信(589899824)',
      actualAmount: '188.00',
      billAmount: '188.00',
      fee: '0',
      adjustmentAmount: '0'
    },
    {
      id: 5,
      date: '2025.05.04',
      status: '待确认',
      statusColor: 'pending' as const,
      billStatus: 'pending_confirm' as const,
      period: '2025.05.03-2025.05.03',
      scenarioType: '储值分账',
      rule: '储值分账跨账期退款/退货',
      store: '银豹支付测试门店',
      accountNumber: 'yinbao_123456',
      paymentTime: '2025.05.03 17:38:29',
      direction: '门店到总部',
      amountDue: '220.00',
      amountPaid: '220.00',
      detailStore: '啡尝解忧(西万达店)',
      billNumber: 'LABI176590613746940484',
      detailStatus: '待确认',
      billType: '应收账单',
      detailPeriod: '2025.12.16-2025.12.16',
      detailRule: '啡尝解忧12家店 分成比例5%',
      ruleType: '门店分账',
      billDate: '2025.12.17',
      batchNumber: 'LABA176590613617240030',
      paymentDate: '2025.12.17 12:05:37',
      detailDirection: '门店支付给总部',
      storeAccount: '6217001234567890123',
      paymentAccount: '微信(589899824)',
      receivingAccount: '微信(589899824)',
      actualAmount: '220.00',
      billAmount: '220.00',
      fee: '0',
      adjustmentAmount: '0'
    }
  ];

  const selectedBillData = selectedBill !== null ? bills.find(b => b.id === selectedBill) : null;

  // Filter bills based on active tab
  const filteredBills = bills.filter((bill) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'payable') return bill.billType === '应付账单';
    if (activeTab === 'receivable') return bill.billType === '应收账单';
    return true;
  });

  // Entry page selection
  if (currentPage === 'entry') {
    return (
      <div className="min-h-screen bg-[#2a2a2a]">
        <div className="max-w-[375px] mx-auto min-h-screen bg-[#f5f5f5] flex flex-col items-center justify-center gap-4 px-4">
          <button
            onClick={() => setCurrentPage('bill_management')}
            className="bg-white rounded-[4px] w-[355px] p-6 active:opacity-80 transition-opacity"
          >
            <p className="text-[17px] text-[#3e3e3e] text-center" style={{ fontWeight: 700 }}>分账账单管理</p>
          </button>
          <button
            onClick={() => setCurrentPage('order_commission')}
            className="bg-white rounded-[4px] w-[355px] p-6 active:opacity-80 transition-opacity"
          >
            <p className="text-[17px] text-[#3e3e3e] text-center" style={{ fontWeight: 700 }}>订单分账明细</p>
          </button>
        </div>
      </div>
    );
  }

  // Order Commission Page
  if (currentPage === 'order_commission') {
    return <OrderCommissionPage onBack={() => setCurrentPage('entry')} />;
  }

  // Bill Management Page (existing page)
  return (
    <>
      <div className="min-h-screen bg-[#2a2a2a]">
        {/* Header */}
        <div className="sticky top-0 z-10">
          <div className="max-w-[375px] mx-auto h-[44px] bg-white">
            <NavigationBar title="分账账单" onBack={() => setCurrentPage('entry')} />
          </div>
          {/* Tab Bar */}
          <div className="max-w-[375px] mx-auto">
            <SimpleTabBar
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>
          {/* Filter Bar */}
          <div className="max-w-[375px] mx-auto">
            <FilterBar 
              filters={[
                { id: 'filter_time', label: '筛选时间' },
                { id: 'commission_rule', label: '分账规则' },
                { id: 'bill_status', label: '账单状态' },
                { id: 'settlement_store', label: '结算门店' }
              ]}
            />
          </div>
        </div>

        {/* Bill List */}
        <div className="max-w-[375px] mx-auto p-[10px] bg-[#f5f5f5] min-h-screen">
          <div className="flex flex-col gap-3 items-center">
            {filteredBills.map((bill) => (
              <BillCard
                key={bill.id}
                date={bill.date}
                status={bill.status}
                statusColor={bill.statusColor}
                period={bill.period}
                scenarioType={bill.scenarioType}
                billType={bill.billType}
                rule={bill.rule}
                store={bill.store}
                accountNumber={bill.accountNumber}
                paymentTime={bill.paymentTime}
                direction={bill.direction}
                amountDue={bill.amountDue}
                amountPaid={bill.amountPaid}
                onClick={() => setSelectedBill(bill.id)}
                onRuleClick={() => setShowRuleDetail(true)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Detail Page Overlay */}
      {selectedBillData && (
        <BillDetailPage
          onClose={() => setSelectedBill(null)}
          billData={{
            store: selectedBillData.detailStore,
            billNumber: selectedBillData.billNumber,
            status: selectedBillData.detailStatus,
            billType: selectedBillData.billType,
            scenarioType: selectedBillData.scenarioType,
            direction: selectedBillData.detailDirection,
            storeAccount: selectedBillData.storeAccount,
            paymentAccount: selectedBillData.paymentAccount,
            receivingAccount: selectedBillData.receivingAccount,
            period: selectedBillData.detailPeriod,
            rule: selectedBillData.detailRule,
            ruleType: selectedBillData.ruleType,
            billDate: selectedBillData.billDate,
            batchNumber: selectedBillData.batchNumber,
            paymentDate: selectedBillData.paymentDate,
            orderAmount: selectedBillData.orderAmount
          }}
          paymentDetail={{
            actualAmount: selectedBillData.actualAmount,
            billAmount: selectedBillData.billAmount,
            fee: selectedBillData.fee,
            adjustmentAmount: selectedBillData.adjustmentAmount
          }}
          onRuleClick={() => setShowRuleDetail(true)}
        />
      )}
      
      {/* Commission Rule Detail Page Overlay */}
      {showRuleDetail && (
        <CommissionRuleDetailPage onBack={() => setShowRuleDetail(false)} />
      )}
    </>
  );
}