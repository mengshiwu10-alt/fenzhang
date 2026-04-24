export default function Component() {
  return (
    <div className="bg-[rgba(14,149,255,0.1)] relative rounded-[2px] size-full" data-name="标签">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[6px] py-[5px] relative size-full">
          <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#2878ff] text-[10px] text-nowrap">待支付</p>
        </div>
      </div>
    </div>
  );
}