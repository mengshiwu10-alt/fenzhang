function IconLeft() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[12px]" data-name="icon_left">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon_left">
          <path d="M13 3L6 10L13 17" id="Vector 5" stroke="var(--stroke-0, #212121)" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="基础导航栏">
      <IconLeft />
      <div className="absolute flex flex-col justify-center leading-[0] left-[42.13%] not-italic right-[41.87%] text-[#212121] text-[15px] text-center text-nowrap top-1/2 translate-y-[-50%]">
        <p className="leading-[20px]" style={{ fontWeight: 700 }}>分账账单</p>
      </div>
    </div>
  );
}