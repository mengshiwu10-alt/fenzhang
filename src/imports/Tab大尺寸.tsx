function Tab() {
  return (
    <div className="content-stretch flex flex-col gap-[11px] h-[40px] items-center justify-end relative shrink-0 w-[64px]" data-name="tab标题">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#212121] text-[15px] text-center text-nowrap">分类名称</p>
      <div className="bg-[#2878ff] h-[2px] shrink-0 w-[52px]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex font-['PingFang_SC:Regular',sans-serif] gap-[4px] items-center justify-center leading-[20px] not-italic relative shrink-0 text-[#9e9e9e] text-[15px] text-center text-nowrap">
      <p className="relative shrink-0">分类2</p>
      <p className="relative shrink-0">22</p>
    </div>
  );
}

function Tab1() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-center px-0 py-[7px] relative shrink-0 w-[64px]" data-name="tab标题">
      <Frame2 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#9e9e9e] text-[15px] text-center text-nowrap">分类</p>
    </div>
  );
}

function Tab2() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-center px-0 py-[7px] relative shrink-0 w-[64px]" data-name="tab标题">
      <Frame1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex gap-[22px] items-start left-[27px] top-0">
      <Tab />
      <Tab1 />
      {[...Array(2).keys()].map((_, i) => (
        <Tab2 key={i} />
      ))}
    </div>
  );
}

export default function Tab3() {
  return (
    <div className="relative size-full" data-name="tab-大尺寸">
      <div className="absolute bg-white inset-0 rounded-[1px]" data-name="矩形" />
      <Frame />
    </div>
  );
}