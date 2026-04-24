interface TagProps {
  children: string;
  type?: 'pending' | 'success' | 'error' | 'outline';
}

export default function Tag({ children, type = 'pending' }: TagProps) {
  const getTagStyle = () => {
    switch (type) {
      case 'pending':
        return {
          bg: 'bg-[rgba(14,149,255,0.1)]',
          text: 'text-[#2878ff]',
          border: ''
        };
      case 'success':
        return {
          bg: 'bg-[rgba(0,200,83,0.1)]',
          text: 'text-[#00c853]',
          border: ''
        };
      case 'error':
        return {
          bg: 'bg-[rgba(255,77,79,0.1)]',
          text: 'text-[#ff4d4f]',
          border: ''
        };
      case 'outline':
        return {
          bg: 'bg-white',
          text: 'text-[#818181]',
          border: 'border border-[#E5E5E5]'
        };
      default:
        return {
          bg: 'bg-[rgba(14,149,255,0.1)]',
          text: 'text-[#2878ff]',
          border: ''
        };
    }
  };

  const style = getTagStyle();

  return (
    <div className={`${style.bg} ${style.border} relative rounded-[2px] inline-flex`}>
      <div className="flex flex-row items-center">
        <div className="content-stretch flex items-center px-[6px] py-[5px] relative">
          <p className={`font-['PingFang_SC',sans-serif] leading-[14px] not-italic relative shrink-0 ${style.text} text-[10px] text-nowrap`} style={{ fontWeight: 600 }}>
            {children}
          </p>
        </div>
      </div>
    </div>
  );
}