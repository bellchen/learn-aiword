const WordRoots_Part4 = [
  {
    id: 31, root: "Computer Use", origin: "开发工具",
    meaning: "AI 像人一样操作电脑桌面的能力",
    description: "Computer Use（计算机使用）是 AI 的新能力——像人类一样操作电脑：移动鼠标、点击按钮、输入文字、截图分析。比传统 API 调用更灵活，能操作任何有图形界面的软件即使没有 API。Anthropic Claude 首个公开提供此能力。这项技术让 AI 能帮你操作不支持自动化的遗留系统。",
    examples: [
      { word: "GUI 自动化", meaning: "AI 通过操作图形界面完成任务", breakdown: { root: "Computer Use" }, explanation: "AI 可以打开浏览器、填写表单、点击提交、截图验证结果——就像远程操作电脑的助手。" },
      { word: "跨应用操作", meaning: "AI 在不同软件间切换操作", breakdown: { root: "Computer Use" }, explanation: "AI 可从 Excel 读取数据，切换到浏览器填写表单，再打开终端运行命令——跨应用无缝衔接。" },
      { word: "屏幕理解", meaning: "AI 通过截图理解当前屏幕内容", breakdown: { root: "Computer Use" }, explanation: "AI 定期截屏分析，理解当前界面状态（弹窗、错误提示、加载进度等），决定下一步操作。" }
    ],
    quiz: { question: "Computer Use 相比 API 调用的优势？", options: ["速度更快", "能操作任何有图形界面的软件", "更安全", "费用更低"], correctAnswer: 1 }
  },
  {
    id: 32, root: "MVP 最小可行产品", origin: "项目管理",
    meaning: "用最少功能满足核心需求的产品版本",
    description: "MVP（Minimum Viable Product）是精益创业的核心概念：用最少功能、最短时间做出能验证想法的产品版本。在 AI 编程时代 MVP 构建速度被大幅加速——过去需要数周的原型现在几小时就能完成。关键是'最小'但'可行'：不是做残缺品而是砍掉非核心功能只保留能验证核心假设的最小集合。",
    examples: [
      { word: "核心功能优先", meaning: "只实现最关键的功能", breakdown: { root: "MVP" }, explanation: "外卖 APP 的 MVP 只需'浏览菜单 + 下单 + 支付'三个功能，评价优惠券可后续迭代。" },
      { word: "快速验证", meaning: "尽快把产品推向用户验证想法", breakdown: { root: "MVP" }, explanation: "与其花 6 个月做完美产品然后发现方向错误，不如花 1 周做 MVP 验证用户是否真正需要。" },
      { word: "AI 加速 MVP", meaning: "用 AI 大幅缩短 MVP 开发时间", breakdown: { root: "MVP" }, explanation: "用 Bolt.new 或 Cursor Agent 一天内就能做出可演示的 MVP，大幅降低验证成本。" }
    ],
    quiz: { question: "MVP 的 V 代表什么？", options: ["Version", "Viable", "Visual", "Virtual"], correctAnswer: 1 }
  },
  {
    id: 33, root: "迭代开发", origin: "项目管理",
    meaning: "小步快跑，每个周期完成部分功能并获取反馈",
    description: "迭代开发将大项目拆成多个小周期（迭代），每个迭代完成一部分功能并交付用户，根据反馈调整下一轮方向。与瀑布式开发不同强调'小步快跑'。在 AI 编程中迭代更重要——AI 生成的代码不一定一次就对，需要多轮对话逐步完善。'先让它跑起来，再让它跑得对，最后让它跑得快'。",
    examples: [
      { word: "Sprint", meaning: "敏捷开发中一个迭代周期", breakdown: { root: "迭代开发" }, explanation: "Sprint 通常 1-2 周，每个 Sprint 有明确目标如完成用户注册功能，结束时交付可用功能。" },
      { word: "用户反馈", meaning: "根据用户使用情况调整开发方向", breakdown: { root: "迭代开发" }, explanation: "每次迭代后收集反馈，常用功能优先完善，很少用的功能降低优先级。" },
      { word: "持续改进", meaning: "每次迭代都比上一次更好", breakdown: { root: "迭代开发" }, explanation: "第一轮做基础功能，第二轮优化体验，第三轮提升性能——每轮产品都在进步。" }
    ],
    quiz: { question: "迭代开发与瀑布式开发的核心区别？", options: ["速度更慢", "不需要测试", "小步快跑频繁交付", "只适合小项目"], correctAnswer: 2 }
  },
  {
    id: 34, root: "重构", origin: "项目管理",
    meaning: "不改变功能的前提下改进代码结构",
    description: "重构（Refactoring）在不改变代码外部行为前提下改进内部结构，提升可读性、可维护性和可扩展性。像整理房间——东西还是那些但摆放更整齐找东西更方便。常见手法：提取函数、重命名变量、消除重复代码、简化条件表达式。AI 是重构的好帮手能快速识别代码中的'坏味道'。",
    examples: [
      { word: "提取函数", meaning: "将一段逻辑抽取为独立函数", breakdown: { root: "重构" }, explanation: "200 行的函数太长，把数据验证、格式转换、错误处理分别提取为独立函数各做一件事。" },
      { word: "重命名", meaning: "用更清晰的名字替换含糊命名", breakdown: { root: "重构" }, explanation: "把 data 改为 userProfile，把 fn1 改为 validateEmail——好的命名是最好的注释。" },
      { word: "消除重复", meaning: "将重复代码合并为一处", breakdown: { root: "重构" }, explanation: "DRY 原则：如果同样逻辑出现两次以上就应该提取为共用函数。" }
    ],
    quiz: { question: "重构的前提条件？", options: ["必须添加新功能", "不改变代码的外部行为", "必须重写所有代码", "只能由人工完成"], correctAnswer: 1 }
  },
  {
    id: 35, root: "技术债", origin: "项目管理",
    meaning: "为赶进度而采用的临时方案，未来需修复",
    description: "技术债（Technical Debt）就像信用卡欠款——为快速上线而采用的临时方案（硬编码、跳过测试），短期节省时间但未来产生'利息'：代码越来越难维护、Bug 越来越多。AI 编程尤其容易积累技术债——AI 生成的代码可能'能跑但不优'，不及时审查重构技术债会快速积累。",
    examples: [
      { word: "硬编码", meaning: "将配置值直接写在代码中", breakdown: { root: "技术债" }, explanation: "数据库密码写在代码里、接口地址硬编码在函数中——需要后续提取为配置文件。" },
      { word: "缺少测试", meaning: "代码没有单元测试覆盖", breakdown: { root: "技术债" }, explanation: "为赶 deadline 跳过写测试，导致后续修改代码没有安全网。" },
      { word: "Todo 注释", meaning: "代码中的 // TODO: 标记", breakdown: { root: "技术债" }, explanation: "'// TODO: 需要优化性能'——每个 TODO 都是一笔技术债需要建立机制定期清理。" }
    ],
    quiz: { question: "技术债最像生活中的什么？", options: ["银行存款", "信用卡欠款", "工资收入", "股票投资"], correctAnswer: 1 }
  },
  {
    id: 36, root: "上下文工程", origin: "项目管理",
    meaning: "有策略地管理提供给 AI 的信息",
    description: "上下文工程（Context Engineering）是 AI 编程中被低估但极重要的技能。核心是有策略地管理提供给 AI 的信息——既要给够（AI 需要足够信息理解需求），又不能给多（信息过载让 AI 混乱或遗忘关键信息）。好的上下文工程包括：精选相关代码、提供清晰需求、附带技术约束、给出期望格式。",
    examples: [
      { word: "@file 引用", meaning: "在 AI 对话中精确引用特定文件", breakdown: { root: "上下文工程" }, explanation: "在 Cursor 中用 @file 引用相关代码文件而不是让 AI 自己在整个项目中搜索——更精准更快。" },
      { word: "信息精简", meaning: "只提供与任务相关的信息", breakdown: { root: "上下文工程" }, explanation: "修复 CSS Bug 时只需提供相关的 HTML 和 CSS 文件不需要把整个后端代码都塞给 AI。" },
      { word: "规则文件", meaning: "用配置文件预设项目上下文", breakdown: { root: "上下文工程" }, explanation: ".cursorrules 或 CLAUDE.md 提前告知 AI 技术栈和规范减少每次都要重复说明。" }
    ],
    quiz: { question: "上下文工程的核心原则？", options: ["给 AI 越多信息越好", "不给 AI 任何信息", "信息要足够但不过载", "只能用英文"], correctAnswer: 2 }
  },
  {
    id: 37, root: "规则文件", origin: "项目管理",
    meaning: "告知 AI 项目规范和编码风格的配置文件",
    description: "规则文件是项目中专门为 AI 准备的配置文件，告知技术栈、编码规范、命名约定、目录结构等。Cursor 用 .cursorrules，Claude Code 用 CLAUDE.md，CodeBuddy 用 .codebuddy 目录。好的规则文件就像新员工的'项目入门指南'，AI 阅读后就能按团队规范写代码。",
    examples: [
      { word: ".cursorrules", meaning: "Cursor IDE 的项目规则文件", breakdown: { root: "规则文件" }, explanation: "放在项目根目录定义'使用 TypeScript'、'组件用函数式'、'API 响应用统一格式'等规则。" },
      { word: "CLAUDE.md", meaning: "Claude Code 的项目配置文件", breakdown: { root: "规则文件" }, explanation: "Markdown 格式描述项目背景、技术栈、注意事项，Claude Code 每次操作前都会参考。" },
      { word: "最佳实践", meaning: "规则文件应包含的关键信息", breakdown: { root: "规则文件" }, explanation: "好的规则文件应含：技术栈说明、目录结构、命名规范、禁止事项、测试要求等。" }
    ],
    quiz: { question: "规则文件的作用最像什么？", options: ["代码编译器", "新员工入职指南", "数据库", "操作系统"], correctAnswer: 1 }
  },
  {
    id: 38, root: "AI 幻觉", origin: "风险控制",
    meaning: "AI 输出不符合事实或完全编造的内容",
    description: "AI 幻觉（Hallucination）是 AI 输出看起来有道理但实际错误或完全编造的内容。编程中常见幻觉：使用不存在的 API、编造不存在的库函数、给出看似正确但有 Bug 的代码。根因是 LLM 是概率性文本生成器——选择最可能的下一个词而不是最正确的。应对：使用 RAG 提供真实参考、验证每个关键声明、用测试覆盖 AI 代码。",
    examples: [
      { word: "虚构 API", meaning: "AI 编造不存在的函数或方法", breakdown: { root: "AI 幻觉" }, explanation: "AI 可能建议使用 array.filterMap() 这个不存在的方法，因为它'看起来应该存在'。" },
      { word: "错误引用", meaning: "AI 引用不存在的文档或版本", breakdown: { root: "AI 幻觉" }, explanation: "AI 可能说'根据 React 18 文档的 useServerAction Hook'，但这个 Hook 并不存在。" },
      { word: "逻辑幻觉", meaning: "代码看起来对但实际有隐藏 Bug", breakdown: { root: "AI 幻觉" }, explanation: "AI 生成的排序算法可能在大多数情况下正确但在边界条件下出错。" }
    ],
    quiz: { question: "哪种方法最能减少 AI 幻觉？", options: ["使用更大的模型", "使用 RAG 提供真实参考并验证输出", "让 AI 多生成几遍", "不使用 AI"], correctAnswer: 1 }
  },
  {
    id: 39, root: "温度 (Temperature)", origin: "风险控制",
    meaning: "控制 AI 输出随机性的参数",
    description: "温度（Temperature）是控制 AI 输出随机性的关键参数，范围通常从 0 到 2。低温度（如 0.1）让 AI 输出更确定、更保守——适合写代码、做翻译等需要精确的任务。高温度（如 1.0）让 AI 输出更多样、更有创意——适合头脑风暴、写故事。温度为 0 时 AI 每次给出几乎相同的回答。在 AI 编程中通常建议使用低温度以确保代码可靠性。",
    examples: [
      { word: "低温度编程", meaning: "用低温度确保代码稳定性", breakdown: { root: "温度" }, explanation: "设置 temperature=0.1 时 AI 生成的代码更加稳定和可预测适合生产环境。" },
      { word: "高温度头脑风暴", meaning: "用高温度激发创意", breakdown: { root: "温度" }, explanation: "设置 temperature=1.0 时 AI 会给出更多样化的方案适合探索性的架构设计讨论。" },
      { word: "温度调节", meaning: "根据任务类型选择合适的温度", breakdown: { root: "温度" }, explanation: "代码生成用低温度、方案探索用中温度、创意写作用高温度——没有万能的温度值。" }
    ],
    quiz: { question: "写代码时应该使用什么温度？", options: ["高温度（1.0以上）", "低温度（0.1左右）", "始终用默认值", "温度越高越好"], correctAnswer: 1 }
  },
  {
    id: 40, root: "Prompt Engineering", origin: "提示词工程",
    meaning: "系统化设计和优化 AI 提示词的工程实践",
    description: "Prompt Engineering（提示词工程）是一门系统化设计、优化和管理 AI 提示词的工程实践。它不只是'怎么写提示词'，更是一套方法论——包括提示词模板设计、A/B 测试、版本管理、效果评估等。在企业级 AI 应用中 Prompt Engineering 已经成为独立岗位。核心技能包括：理解模型能力边界、设计结构化提示模板、建立提示词质量评估体系。",
    examples: [
      { word: "提示词模板", meaning: "可复用的标准化提示词格式", breakdown: { root: "Prompt Engineering" }, explanation: "定义标准模板如'角色 + 背景 + 任务 + 约束 + 输出格式'，团队统一使用保证质量一致。" },
      { word: "A/B 测试", meaning: "对比不同提示词的效果", breakdown: { root: "Prompt Engineering" }, explanation: "同一个任务用两种不同的提示词分别跑对比输出质量选择更优的版本。" },
      { word: "提示词版本管理", meaning: "像管理代码一样管理提示词", breakdown: { root: "Prompt Engineering" }, explanation: "用 Git 管理提示词的变更记录哪个版本效果最好出了问题可以快速回滚。" }
    ],
    quiz: { question: "Prompt Engineering 不包括以下哪项？", options: ["提示词模板设计", "A/B 测试", "模型参数训练", "效果评估"], correctAnswer: 2 }
  }
];

export { WordRoots_Part4 };
