const SOURCES = {
  "weekly": [
    "阮一峰科技周刊",
    "科技观察",
    "https://www.ruanyifeng.com/blog/",
    "周五更新的《科技爱好者周刊》，收录技术话题、软件和学习资源。"
  ],
  "git": [
    "GitHub Trending",
    "开源项目",
    "https://github.com/trending",
    "从当天的热门仓库里选取部分项目，热度会随时间变化。"
  ],
  "space": [
    "Hugging Face Spaces",
    "AI 体验",
    "https://huggingface.co/spaces",
    "可以在线试用的 AI 应用，按社区近期热度选取。"
  ],
  "anth": [
    "Anthropic Engineering",
    "工程实践",
    "https://www.anthropic.com/engineering",
    "Anthropic 工程团队发表的实践文章，关注智能体、评估和软件开发。"
  ],
  "robot": [
    "LeRobot",
    "具身智能",
    "https://huggingface.co/lerobot",
    "Hugging Face 机器人团队的文章、实践记录与版本发布。"
  ],
  "code": [
    "OpenCode",
    "版本更新",
    "https://opencode.ai/changelog",
    "从官方更新日志或稳定版发布说明查看工具变化。"
  ]
};
const START = {
  "robot": [
    [
      "streaming-dataloader",
      "如何读取超过 100 TB 的机器人数据？",
      "训练机器人时，本地硬盘装不下整个数据集怎么办？LeRobot 团队分享了边训练边读取数据的做法。",
      "2026-12-22",
      "Streaming 100 TB+ Robot Datasets"
    ],
    [
      "language-conditioned-policies",
      "用一句话指挥机器人",
      "人说“把杯子放进水槽”，机器人如何从画面判断下一步？对照仿真演示，看看规划模型和动作模型怎样配合。",
      "2026-12-21",
      "Prompting Robots with LeRobot"
    ],
    [
      "robots-that-talk",
      "给机器人示范数据加上语言标注",
      "把一句任务指令拆成不同阶段，标注每段动作对应的语言，观察机器人训练样本长什么样。",
      "2026-12-21",
      "Extensive Language Support in LeRobot Dataset"
    ],
    [
      "robot-folding",
      "机器人怎样学会叠衣服？",
      "从采集双臂操作示范到训练和评估，看看怎样把叠衣服变成一个可以复现的机器人学习项目。",
      "2026-12-21",
      "Unfolding Robotics"
    ],
    [
      "lerobot-release-v070",
      "LeRobot v0.7.0 的主要变化",
      "新版支持流式读取大型数据集，也加入了用语言引导机器人动作的能力。",
      "2026-11-05",
      "LeRobot v0.7.0"
    ]
  ],
  "weekly": [
    [
      "425",
      "数学末日",
      "从一张记录数学难题进展的方格图出发，讨论 AI 如何影响数学研究。",
      "2026-12-25"
    ],
    [
      "424",
      "Awesome 仓库不再 awesome",
      "收藏的技术清单还能用多久？这一期讨论开源资源合集中常见的过时、筛选和维护问题。",
      "2026-12-18"
    ],
    [
      "422",
      "Anthropic 员工如何看待 AI",
      "从一位参与模型安全工作的研究者的访谈，了解 AI 团队怎样看待技术变化和自己的工作。",
      "2026-12-04"
    ]
  ],
  "code": [
    [
      "v2.7.0",
      "在 Code Mode 里调用 OpenCode",
      "脚本可按权限调用指定 API。后台任务的状态同步和桌面端表格显示也有改进。",
      "2026-12-29",
      "Call OpenCode from Code Mode"
    ],
    [
      "v2.6.7",
      "导出对话记录，直接预览 HTML",
      "可以把对话导出为 Markdown 或 JSON，方便整理项目笔记。桌面和网页端都能预览本地 HTML。",
      "2026-12-22",
      "Persistent mode on more models"
    ],
    [
      "v2.6.6",
      "网页端和远程服务支持图形界面插件",
      "这一版扩展了实验性界面插件的使用范围，也调整了侧栏分组和媒体浏览体验。",
      "2026-12-20",
      "GUI plugins on Web and remote servers"
    ]
  ],
  "anth": [
    [
      "migrating-api-to-rust",
      "把消息 API 从 Python 迁移到 Rust",
      "工程团队复盘如何在保持原有接口的同时迁移服务。适合关注后端性能、测试和部署的读者。",
      "2026-11-25",
      "Migrating our Messages API to Rust"
    ],
    [
      "building-strong-safety-evaluations",
      "如何设计有效的 AI 安全评测",
      "了解团队如何设计评测，判断一个模型在不同使用条件下的实际表现。",
      "2026-11-13",
      "Building strong safety evaluations"
    ],
    [
      "components-of-agent-memory",
      "智能体如何决定该记住什么？",
      "保存所有对话会带来大量噪声。文章讨论智能体如何筛选经验、整理记忆并修正错误。",
      "2026-11-06",
      "The components of agent memory"
    ],
    [
      "harness-design-long-running-apps",
      "让智能体持续开发长任务",
      "怎样拆分复杂需求、检查阶段成果并从中断处继续？这篇工程实践讨论了长时间运行的编程任务。",
      "2026-03-24",
      "Harness design for long-running application development"
    ]
  ],
  "git": [
    [
      "Thysrael/Horizon",
      "Horizon",
      "聚合多个信息来源，再由 AI 筛选和整理新闻。可以从源码了解一个个人资讯聚合工具如何工作。",
      "",
      "Python"
    ],
    [
      "mattpocock/skills",
      "skills",
      "开发者公开的编程智能体技能集。可以从具体的 SKILL.md 学习如何把日常工程经验写成可复用的步骤。",
      "",
      "Shell"
    ],
    [
      "infiniflow/ragflow",
      "RAGFlow",
      "一个开源的检索增强生成项目。可以研究智能体如何从已有文档中找到回答问题所需的内容。",
      "",
      "Go"
    ],
    [
      "pbakaus/impeccable",
      "Impeccable",
      "为编程助手提供设计规范和界面检查工具，帮助检查网页的布局、用色与易用性。",
      "",
      "Rust"
    ],
    [
      "shinyobjectz/raea",
      "Raea",
      "使用 React 和 TypeScript 描述图像、动画与三维内容，在本机 GPU 上渲染。",
      "",
      "TypeScript"
    ]
  ],
  "space": [
    [
      "facebook/ActionMeshV2",
      "ActionMeshV2",
      "从视频生成带动作的三维网格，观察画面中的运动如何转成 3D 数据。"
    ],
    [
      "speridlabs/iris-360",
      "Iris 360",
      "用文字、照片或两者的组合生成 360° 全景，适合探索虚拟场景与校园漫游。"
    ],
    [
      "OpenEvals/local-llm-leaderboard",
      "Local LLM Leaderboard",
      "比较本地大模型的量化版本与微调版本在智能体任务中的表现。"
    ],
    [
      "webgpu-kernels/diffusers.js",
      "Diffusers.js",
      "通过 WebGPU 在浏览器中运行生成模型，体验本机显卡如何参与计算。"
    ],
    [
      "Lynote/ai-study-guide-maker",
      "AI Study Guide Maker",
      "将课堂资料和学习笔记整理成复习指南的交互示例。"
    ]
  ]
};
const EDITION = "2026-12-29";
const HOME = {robot:'https://huggingface.co/blog/lerobot/',anth:'https://www.anthropic.com/research/',code:'https://opencode.ai/changelog/',weekly:'https://github.com/ruanyf/weekly/blob/master/docs/issue-',space:'https://huggingface.co/spaces/',git:'https://github.com/'};
function item(s,id,title,body='',when='',meta='',url=''){
  const found = START[s].find(r => r[0].toLowerCase()===id.toLowerCase());
  const label = found?.[1] || title || id;
  const descr = found?.[2] || body || '';
  const prefix = s==='weekly' ? '第 '+id+' 期 · ' : s==='code' ? id+' · ' : '';
  return {s, key:s+'/'+id, title:prefix+label, body:descr, meta:meta||found?.[4]||'', date:when||found?.[3]||'',
    url:url||HOME[s]+id+(s==='weekly'?'.md':'')};
}
const baseFeed = Object.fromEntries(Object.keys(SOURCES).map(s=>[s, START[s].map(row=>item(s,...row))]));
