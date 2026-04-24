function Frame4() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full">
      <p className="basis-0 font-['PingFang_SC:Semibold',sans-serif] grow leading-[17px] min-h-px min-w-px not-italic relative shrink-0 text-[#3e3e3e] text-[13px]">账单日2025.05.19</p>
      <div className="bg-[rgba(14,149,255,0.1)] content-stretch flex h-[20px] items-center px-[6px] py-[5px] relative rounded-[2px] shrink-0" data-name="标签">
        <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#2878ff] text-[10px] text-nowrap">待支付</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col font-['PingFang_SC:Regular',sans-serif] gap-[2px] items-end leading-[16px] not-italic relative shrink-0 text-[#818181] text-[12px] w-full">
      <p className="relative shrink-0 w-full">账单周期：2025.05.18-2025.05.18</p>
      <p className="relative shrink-0 w-full">分账规则：储值分账跨账期退款/退货</p>
      <p className="relative shrink-0 w-full">结算门店：银豹支付测试门店</p>
      <p className="relative shrink-0 w-full">支付时间：2025.05.18</p>
      <p className="relative shrink-0 w-full">结算方向：门店到总部</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
      <Frame4 />
      <Frame />
    </div>
  );
}

function Frame2() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px not-italic relative shrink-0">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[16px] relative shrink-0 text-[#818181] text-[12px] w-full">账单应付</p>
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#3e3e3e] text-[16px] w-full">99.00</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px not-italic relative shrink-0">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[16px] relative shrink-0 text-[#818181] text-[12px] w-full">账单实付</p>
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#3e3e3e] text-[16px] w-full">99.00</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame2 />
      <Frame3 />
    </div>
  );
}

export default function Frame6() {
  return (
    <div className="bg-white relative rounded-[4px] size-full">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start p-[14px] relative size-full">
          <Frame1 />
          <div className="h-0 relative shrink-0 w-full">
            <div className="absolute inset-[-0.5px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327 1">
                <line id="Line 1" stroke="var(--stroke-0, #F0F0F0)" strokeWidth="0.5" x2="327" y1="0.25" y2="0.25" />
              </svg>
            </div>
          </div>
          <Frame5 />
        </div>
      </div>
    </div>
  );
}