interface SimpleTabBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  tabs: Array<{
    id: string;
    label: string;
  }>;
}

export default function SimpleTabBar({ activeTab, onTabChange, tabs }: SimpleTabBarProps) {
  return (
    <div className="bg-white h-[40px] w-full">
      <div className="flex h-full">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col h-full items-center justify-end relative flex-1"
          >
            {/* Tab Text */}
            <div className="flex gap-[4px] items-center justify-center pb-[7px]">
              <p
                className={`leading-[20px] text-[15px] text-center text-nowrap ${
                  activeTab === tab.id
                    ? 'text-[#212121]'
                    : 'text-[#9e9e9e]'
                }`}
                style={activeTab === tab.id ? { fontWeight: 700 } : undefined}
              >
                {tab.label}
              </p>
            </div>

            {/* Active Indicator */}
            {activeTab === tab.id && (
              <div className="bg-[#2878ff] h-[2px] w-[52px] absolute bottom-0"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}