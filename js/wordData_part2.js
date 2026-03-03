const WordRoots_Part2 = [
  {
    id: 11, root: "零样本提示", origin: "提示词工程",
    meaning: "直接给 AI 任务指令，不提供任何示例",
    description: "零样本提示（Zero-shot Prompting）是最简单直接的提示方式：只描述任务不给示例。例如'将以下英文翻译成中文：Hello World'。依赖模型的通用能力，如果模型够强仅凭任务描述就能理解需求。适合简单明确的任务，但对格式严格或领域特殊的任务可能产生不符合预期的输出。",
    examples: [
      { word: "直接指令", meaning: "不加示例的简洁提示", breakdown: { root: "零样本提示" }, explanation: "'用 Python 写一个冒泡排序' 就是零样本提示——任务明确，AI 训练数据中有足够的排序示例。" },
      { word: "格式指定", meaning: "在零样本中要求特定输出格式", breakdown: { root: "零样本提示" }, explanation: "'分析这段代码的时间复杂度用 O(n) 符号表示' 通过格式约束零样本输出。" },
      { word: "能力评估", meaning: "用零样本测试模型基础能力", breakdown: { root: "零样本提示" }, explanation: "零样本提示常用于评估不同模型的基础编程能力。" }
    ],
    quiz: { question: "零样本提示的特点是什么？", options: ["需要提供大量示例", "不给示例直接描述任务", "必须用英文", "只能用于翻译"], correctAnswer: 1 }
  },
  {
    id: 12, root: "少样本提示", origin: "提示词工程",
    meaning: "提供几个示例让 AI 学习格式和风格",
    description: "少样本提示（Few-shot Prompting）在指令中附带几个输入-输出示例让 AI 学会期望的格式或风格。就像用例教学——不用长篇解释规则，给几个例子 AI 就能领悟。例如想让 AI 将驼峰转下划线，给 2-3 个示例比解释规则更高效。在代码风格统一、文档生成、数据格式转换等任务中特别有效。通常 3-5 个示例就够。",
    examples: [
      { word: "格式学习", meaning: "通过示例教 AI 输出特定格式", breakdown: { root: "少样本提示" }, explanation: "示例：'userName → user_name, firstName → first_name'，AI 学会驼峰转下划线规则。" },
      { word: "风格迁移", meaning: "让 AI 模仿示例中的写作风格", breakdown: { root: "少样本提示" }, explanation: "给几段已有的代码注释示例，AI 按相同风格为新代码添加注释保持一致性。" },
      { word: "分类任务", meaning: "用示例教 AI 进行分类", breakdown: { root: "少样本提示" }, explanation: "示例：'NullPointerException → 严重, deprecated → 低'，AI 学会按级别分类日志。" }
    ],
    quiz: { question: "少样本提示通常需要多少个示例？", options: ["0 个", "3-5 个", "100 个以上", "越多越好"], correctAnswer: 1 }
  },
  {
    id: 13, root: "Vibe Coding", origin: "AI编程模式",
    meaning: "用自然语言描述需求让 AI 写代码的编程方式",
    description: "Vibe Coding（氛围编程）由前 OpenAI 联合创始人 Andrej Karpathy 提出。核心理念：不需要精通编程语法，只需'感受'你想要什么用自然语言表达出来，AI 来写代码。重点从'怎么写'转移到'想要什么'。这降低了编程门槛让非程序员也能创建应用。最适合快速原型开发和个人项目，但不理解代码原理可能导致难以调试的 Bug。",
    examples: [
      { word: "自然语言编程", meaning: "用日常语言描述功能需求", breakdown: { root: "Vibe Coding" }, explanation: "'做一个待办清单应用，支持添加、删除、标记完成，数据存本地' 就能让 AI 生成完整应用。" },
      { word: "快速原型", meaning: "用 Vibe Coding 快速验证产品想法", breakdown: { root: "Vibe Coding" }, explanation: "创业者几小时内就能做出可演示的产品原型，大幅缩短从想法到验证的时间。" },
      { word: "Andrej Karpathy", meaning: "Vibe Coding 概念的提出者", breakdown: { root: "Vibe Coding" }, explanation: "前 OpenAI 联合创始人、前 Tesla AI 总监，2024 年提出 Vibe Coding 概念引发行业热议。" }
    ],
    quiz: { question: "Vibe Coding 的核心理念是什么？", options: ["必须精通语法才能编程", "用自然语言描述需求让 AI 写代码", "只能用 Python", "不需要人参与"], correctAnswer: 1 }
  },
  {
    id: 14, root: "Agentic Engineering", origin: "AI编程模式",
    meaning: "先规划方案再交给 AI 执行的规范化编程方法",
    description: "Agentic Engineering（智能体工程）是 Vibe Coding 的企业级升级版。与 Vibe Coding 的随性不同，它强调：先想清楚方案（系统设计、技术选型、接口定义），再拆解成 AI 可执行的小任务逐一执行，最后严格验收。核心流程：设计 → 拆解 → 执行 → 验收。结合了人类规划能力和 AI 执行效率，适用于需要可靠性和可维护性的正式项目。",
    examples: [
      { word: "需求分析", meaning: "编码前先清晰定义需求", breakdown: { root: "Agentic Engineering" }, explanation: "不是直接让 AI 写代码，而是先写清楚系统功能、性能要求、安全要求。" },
      { word: "任务拆解", meaning: "把大任务拆成 AI 能处理的小任务", breakdown: { root: "Agentic Engineering" }, explanation: "'开发用户系统'拆解为：设计数据模型→实现注册接口→实现登录→添加权限验证→编写测试。" },
      { word: "验收标准", meaning: "定义 AI 输出必须满足的质量标准", breakdown: { root: "Agentic Engineering" }, explanation: "代码通过所有测试、符合编码规范、没有安全漏洞、性能达标。不达标要求 AI 重做。" }
    ],
    quiz: { question: "Agentic Engineering 的核心流程是什么？", options: ["直接让 AI 写代码", "设计 → 拆解 → 执行 → 验收", "只需写需求文档", "完全不需人参与"], correctAnswer: 1 }
  },
  {
    id: 15, root: "Agentic Coding", origin: "AI编程模式",
    meaning: "AI 像自主智能体一样规划和执行编程任务",
    description: "Agentic Coding（智能体编程）是指 AI 能像独立程序员一样工作：自己分析需求、规划方案、读写文件、运行代码、执行测试、修复 Bug，几乎不需人类干预。与传统'AI 辅助编码'（如代码补全被动建议）本质不同——Agentic Coding 是'主动执行'。Cursor Agent Mode、Claude Code、Devin 都是代表产品。",
    examples: [
      { word: "Cursor Agent Mode", meaning: "Cursor IDE 的智能体编程模式", breakdown: { root: "Agentic Coding" }, explanation: "只需描述需求，Cursor 自动创建文件、写代码、运行终端命令、修复错误直到任务完成。" },
      { word: "Claude Code", meaning: "Anthropic 推出的命令行 AI 编程工具", breakdown: { root: "Agentic Coding" }, explanation: "在终端运行，能自主读取项目文件、理解代码库、执行编辑、运行测试。" },
      { word: "Devin", meaning: "号称第一个 AI 软件工程师", breakdown: { root: "Agentic Coding" }, explanation: "由 Cognition Labs 开发，能自主完成从需求到部署的全流程。" }
    ],
    quiz: { question: "Agentic Coding 与传统代码补全的核心区别？", options: ["补全更准确", "AI 能主动规划和执行任务", "速度更快", "只能用命令行"], correctAnswer: 1 }
  },
  {
    id: 16, root: "多智能体协作", origin: "AI编程模式",
    meaning: "多个 AI 智能体分工合作完成复杂任务",
    description: "多智能体协作是指多个 AI 智能体各自扮演不同角色（架构师、前端、后端、测试），分工合作完成复杂项目。每个 AI 有自己的专长和职责，通过消息传递协调工作。这种模式能并行处理多个子任务大幅提升效率。AutoGen、CrewAI 等框架支持构建多智能体系统。",
    examples: [
      { word: "角色分工", meaning: "每个 AI 智能体承担特定角色", breakdown: { root: "多智能体协作" }, explanation: "架构师 Agent 设计架构，前端 Agent 写 React，后端 Agent 写 API，测试 Agent 写测试用例。" },
      { word: "并行开发", meaning: "多个 Agent 同时处理不同任务", breakdown: { root: "多智能体协作" }, explanation: "前端和后端 Agent 可以同时开发，不需要等待对方完成。" },
      { word: "CrewAI", meaning: "流行的多智能体编排框架", breakdown: { root: "多智能体协作" }, explanation: "CrewAI 允许定义 Agent 的角色、目标和工具，自动编排多个 Agent 协作完成复杂任务。" }
    ],
    quiz: { question: "多智能体协作的核心优势？", options: ["只需一个模型", "能并行处理多个子任务", "不需要网络", "代码量更少"], correctAnswer: 1 }
  },
  {
    id: 17, root: "Agent Teams", origin: "AI编程模式",
    meaning: "3-5 个 AI 组成团队协作开发",
    description: "Agent Teams（智能体团队）由 Claude Code 推广。一个典型团队 3-5 个 AI，有队长负责任务分配和协调。队长接收需求后分配前端、后端、测试任务给不同 Agent，各自独立执行后汇总验收。能将开发效率提升 3-5 倍，特别适合功能模块可并行化的项目。",
    examples: [
      { word: "队长 Agent", meaning: "负责协调其他 Agent 的主控智能体", breakdown: { root: "Agent Teams" }, explanation: "队长接收用户需求，分解为子任务分配给团队成员，收集结果进行整合和质量检查。" },
      { word: "并行任务分配", meaning: "将可并行的任务同时分发", breakdown: { root: "Agent Teams" }, explanation: "改造一个页面，队长可以同时让一个 Agent 改 CSS，另一个改 JS 逻辑，第三个写测试。" },
      { word: "Claude Code Sub-agents", meaning: "Claude Code 中的子代理机制", breakdown: { root: "Agent Teams" }, explanation: "Claude Code 支持启动子代理并行处理任务，主代理规划子代理执行具体文件修改。" }
    ],
    quiz: { question: "Agent Teams 中队长的职责？", options: ["写最多的代码", "任务分配和协调", "只负责测试", "管理服务器"], correctAnswer: 1 }
  },
  {
    id: 18, root: "SDD 规范驱动开发", origin: "AI编程模式",
    meaning: "先写详细规范文档再让 AI 依据规范生成代码",
    description: "SDD（Specification-Driven Development）的核心思想：编码前先创建一份 AI 能理解的详细规范文档——功能描述、接口定义、数据模型、业务规则等。这份规范是'唯一真相来源'，所有代码从规范生成。好处是 AI 有清晰指导不会偏离方向，团队有统一理解，后续维护有文档可查。",
    examples: [
      { word: "API 规范文档", meaning: "详细定义所有 API 接口的文档", breakdown: { root: "SDD" }, explanation: "用 OpenAPI/Swagger 格式定义 API，含路径、参数、返回值、错误码，AI 读完可直接生成代码。" },
      { word: "数据模型规范", meaning: "定义所有数据库表和字段的文档", breakdown: { root: "SDD" }, explanation: "列出每个表的字段名、类型、约束条件、索引和关联关系，AI 能据此生成迁移脚本。" },
      { word: "唯一真相来源", meaning: "规范文档是所有代码的权威参考", breakdown: { root: "SDD" }, explanation: "代码和规范冲突时以规范为准，确保 AI 生成的代码始终符合设计意图。" }
    ],
    quiz: { question: "SDD 中'唯一真相来源'指什么？", options: ["源代码", "规范文档", "测试用例", "用户反馈"], correctAnswer: 1 }
  },
  {
    id: 19, root: "BMAD 方法", origin: "AI编程模式",
    meaning: "使用角色化 AI 智能体组织开发流程的敏捷框架",
    description: "BMAD（Breakthrough Method of Agile AI-Driven Development）将敏捷开发与 AI 智能体结合。定义多个角色化智能体：业务分析师（理解需求）、产品经理（定义功能）、架构师（设计系统）、开发者（写代码）、QA（测试验证），每个角色有专门的提示词和工作流，让 AI 辅助开发更有章可循。",
    examples: [
      { word: "分析师 Agent", meaning: "负责理解和分析业务需求", breakdown: { root: "BMAD" }, explanation: "分析师 Agent 向用户提问，梳理需求，输出结构化的需求文档（PRD）。" },
      { word: "架构师 Agent", meaning: "负责技术方案设计", breakdown: { root: "BMAD" }, explanation: "根据 PRD 设计系统架构，选择技术栈，定义模块划分和接口。" },
      { word: "结构化工作流", meaning: "每个角色有明确的输入输出", breakdown: { root: "BMAD" }, explanation: "需求文档 → 架构设计 → 任务拆解 → 编码实现 → 测试验证，每阶段有 AI 角色负责。" }
    ],
    quiz: { question: "BMAD 方法中不包含哪个角色？", options: ["业务分析师", "产品经理", "销售经理", "架构师"], correctAnswer: 2 }
  },
  {
    id: 20, root: "工具调用 (Tool Use)", origin: "AI核心技术",
    meaning: "AI 通过调用外部工具来完成实际操作",
    description: "工具调用（Tool Use / Function Calling）让 AI 从'只会说'变成'能动手'。传统 AI 只能生成文本，具备工具调用能力的 AI 可以搜索网络、读写文件、执行代码、调用 API、操作数据库。在 AI 编程工具中工具调用使 AI 能自主创建文件、修改代码、运行测试——这是 Agentic Coding 的技术基础。",
    examples: [
      { word: "文件读写", meaning: "AI 自主读取和修改项目文件", breakdown: { root: "工具调用" }, explanation: "Cursor 和 Claude Code 能直接读取代码文件、分析内容、进行修改并保存。" },
      { word: "终端命令执行", meaning: "AI 自主运行 shell 命令", breakdown: { root: "工具调用" }, explanation: "AI 可以自动执行 npm install、git commit、pytest 等命令完成依赖安装和测试运行。" },
      { word: "Function Calling", meaning: "OpenAI 的结构化工具调用协议", breakdown: { root: "工具调用" }, explanation: "AI 输出结构化 JSON（函数名 + 参数），由宿主程序解析执行，再将结果返回给 AI。" }
    ],
    quiz: { question: "工具调用让 AI 具备了什么新能力？", options: ["更好的语言理解", "自主执行实际操作", "更快的训练速度", "更大的上下文窗口"], correctAnswer: 1 }
  }
];

export { WordRoots_Part2 };
