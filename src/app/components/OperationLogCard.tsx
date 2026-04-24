import Tag from './Tag';

interface OperationLogData {
  operationType: string;
  operationTime: string;
  operator: string;
  result: string;
  remark?: string;
}

export default function OperationLogCard() {
  // Mock data for operation logs - in descending time order (newest first)
  const logs: OperationLogData[] = [
    {
      operationType: "支付账单",
      operationTime: "2024-01-15 16:45:32",
      operator: "王五",
      result: "成功",
      remark: "账单金额已核对"
    },
    {
      operationType: "总部初审无误，下发账单至门店",
      operationTime: "2024-01-15 14:20:18",
      operator: "李四",
      result: "成功",
      remark: ""
    },
    {
      operationType: "系统自动审核通过",
      operationTime: "2024-01-15 10:35:25",
      operator: "系统",
      result: "成功",
      remark: ""
    },
    {
      operationType: "系统生成账单",
      operationTime: "2024-01-15 10:30:25",
      operator: "系统",
      result: "成功",
      remark: "系统自动生成账单"
    }
  ];

  return (
    <div className="bg-white rounded-[4px] w-[355px]">
      <div className="p-[14px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[15px] text-[#3e3e3e]" style={{ fontWeight: 700 }}>操作日志</h2>
        </div>

        {/* Timeline */}
        <div className="relative pl-6">
          {logs.map((log, index) => (
            <div key={index} className="relative pb-6 last:pb-0">
              {/* Timeline line */}
              {index < logs.length - 1 && (
                <div className="absolute left-[-20px] top-2 w-[1px] h-[calc(100%+8px)] bg-[#e5e5e5]"></div>
              )}
              
              {/* Timeline dot */}
              <div className="absolute left-[-24px] top-2 w-[8px] h-[8px] rounded-full bg-white border-2 border-[#2878FF]"></div>
              
              {/* Content */}
              <div className="space-y-[2px]">
                {/* Operation Type and Result Tag */}
                <div className="flex items-center gap-[5px]">
                  <div className="text-[14px] text-[#3e3e3e]" style={{ fontWeight: 700 }}>
                    {log.operationType}
                  </div>
                  <Tag type="success">{log.result}</Tag>
                </div>
                
                {/* Operation Time and Operator */}
                <div className="text-[13px] text-[#818181]">
                  {log.operationTime} ({log.operator})
                </div>
                
                {/* Remark - separate line if exists */}
                {log.remark && (
                  <div className="text-[13px] text-[#818181] pt-[2px]">
                    备注：{log.remark}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}