interface FilterBarProps {
  filters: Array<{
    id: string;
    label: string;
    onClick?: () => void;
  }>;
}

function IconSelectDown() {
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

function FilterItem({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="content-stretch flex gap-[4px] items-center relative shrink-0 active:opacity-60 transition-opacity"
    >
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[17px] not-italic relative shrink-0 text-[#3e3e3e] text-[13px] text-center text-nowrap">
        {label}
      </p>
      <IconSelectDown />
    </button>
  );
}

export default function FilterBar({ filters }: FilterBarProps) {
  return (
    <div className="bg-white relative w-full" data-name="筛选项">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-[0px_0px_0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center w-full">
        <div className="content-stretch flex gap-[28px] items-center px-[14px] py-[11px] relative w-full">
          {filters.map((filter) => (
            <FilterItem key={filter.id} label={filter.label} onClick={filter.onClick} />
          ))}
        </div>
      </div>
    </div>
  );
}
