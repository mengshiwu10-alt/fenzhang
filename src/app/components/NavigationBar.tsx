interface NavigationBarProps {
  title: string;
  onBack?: () => void;
}

function IconLeft({ onClick }: { onClick?: () => void }) {
  return (
    <button 
      className="absolute left-[12px] size-[20px] top-[12px]"
      onClick={onClick}
      data-name="icon_left"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon_left">
          <path d="M13 3L6 10L13 17" id="Vector 5" stroke="var(--stroke-0, #212121)" strokeWidth="1.5" />
        </g>
      </svg>
    </button>
  );
}

export default function NavigationBar({ title, onBack }: NavigationBarProps) {
  return (
    <div className="bg-white relative h-[44px] w-full" data-name="基础导航栏">
      {onBack && <IconLeft onClick={onBack} />}
      <div className="absolute flex flex-col justify-center leading-[0] left-[42.13%] not-italic right-[41.87%] text-[#212121] text-[15px] text-center text-nowrap top-1/2 translate-y-[-50%]">
        <p className="leading-[20px]" style={{ fontWeight: 700 }}>{title}</p>
      </div>
    </div>
  );
}
