interface TabBarProps {
  tabs: string[];
  activeTab: string;
  onChange: (tab: string) => void;
}

export default function TabBar({ tabs, activeTab, onChange }: TabBarProps) {
  return (
    <div className="bg-white w-full">
      <div className="flex items-center justify-center px-[10px]">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className="relative px-4 py-3 transition-colors"
          >
            <span
              className={`text-[15px] ${
                activeTab === tab
                  ? 'text-[#2878FF]'
                  : 'text-[#3e3e3e]'
              }`}
              style={{ fontWeight: activeTab === tab ? 600 : 400 }}
            >
              {tab}
            </span>
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2878FF]"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}