function IconSeleteDown() {
  return (
    <div className="relative shrink-0 size-[8px]" data-name="icon_selete down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <g id="icon_selete down">
          <path d="M0.5 2L4 5.5L7.5 2" id="Vector 6" stroke="var(--stroke-0, #818181)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[17px] not-italic relative shrink-0 text-[#3e3e3e] text-[13px] text-center text-nowrap">选项1</p>
      <IconSeleteDown />
    </div>
  );
}

function IconSeleteDown1() {
  return (
    <div className="relative shrink-0 size-[8px]" data-name="icon_selete down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <g id="icon_selete down">
          <path d="M0.5 2L4 5.5L7.5 2" id="Vector 6" stroke="var(--stroke-0, #818181)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[17px] not-italic relative shrink-0 text-[#3e3e3e] text-[13px] text-center text-nowrap">选项2</p>
      <IconSeleteDown1 />
    </div>
  );
}

function IconSeleteDown2() {
  return (
    <div className="relative shrink-0 size-[8px]" data-name="icon_selete down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <g id="icon_selete down">
          <path d="M0.5 2L4 5.5L7.5 2" id="Vector 6" stroke="var(--stroke-0, #818181)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[17px] not-italic relative shrink-0 text-[#3e3e3e] text-[13px] text-center text-nowrap">选项3</p>
      <IconSeleteDown2 />
    </div>
  );
}

function IconSeleteDown3() {
  return (
    <div className="relative shrink-0 size-[8px]" data-name="icon_selete down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <g id="icon_selete down">
          <path d="M0.5 2L4 5.5L7.5 2" id="Vector 6" stroke="var(--stroke-0, #818181)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[17px] not-italic relative shrink-0 text-[#3e3e3e] text-[13px] text-center text-nowrap">选项4</p>
      <IconSeleteDown3 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="筛选项">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-[0px_0px_0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[28px] items-center px-[14px] py-0 relative size-full">
          <Frame />
          <Frame1 />
          <Frame2 />
          <Frame3 />
        </div>
      </div>
    </div>
  );
}