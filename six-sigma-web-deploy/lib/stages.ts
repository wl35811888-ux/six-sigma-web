import type { DmaicStage } from "./types";

export const dmaicStages: Array<{ key: DmaicStage; title: string; description: string }> = [
  {
    key: "Define",
    title: "定义阶段",
    description: "明确业务问题、客户需求、CTQ、项目边界、目标收益和团队职责。"
  },
  {
    key: "Measure",
    title: "测量阶段",
    description: "建立数据收集计划，验证测量系统，计算过程能力并确认当前绩效基线。"
  },
  {
    key: "Analyze",
    title: "分析阶段",
    description: "使用统计推断、图形分析和根因工具识别关键输入变量。"
  },
  {
    key: "Improve",
    title: "改进阶段",
    description: "设计并验证解决方案，通过 DOE、精益工具和风险控制降低缺陷。"
  },
  {
    key: "Control",
    title: "控制阶段",
    description: "建立 SPC、控制计划、标准作业和移交机制，确保改善结果持续。"
  }
];
