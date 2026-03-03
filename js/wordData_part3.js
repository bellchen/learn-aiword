const WordRoots_Part3 = [
  {
    id: 21, root: "MCP 模型上下文协议", origin: "AI核心技术",
    meaning: "标准化 AI 连接外部工具和数据源的统一协议",
    description: "MCP（Model Context Protocol）是 Anthropic 提出的开放标准，被称为 AI 世界的'USB 接口'。在 MCP 之前每个 AI 工具连接外部服务都需要单独开发接口。MCP 统一了 AI 与外部世界的通信方式：任何工具只需实现 MCP 协议就能被任何支持 MCP 的 AI 访问，就像 USB 统一了设备连接标准。",
    examples: [
      { word: "MCP Server", meaning: "提供特定功能的 MCP 服务端", breakdown: { root: "MCP" }, explanation: "一个 MCP Server 可提供数据库查询、文件管理等能力，例如 GitHub MCP Server 让 AI 直接管理仓库。" },
      { word: "MCP Client", meaning: "支持 MCP 协议的 AI 应用端", breakdown: { root: "MCP" }, explanation: "Cursor、Claude Desktop、CodeBuddy 等都是 MCP Client，能自动发现并调用 MCP Server 提供的工具。" },
      { word: "即插即用", meaning: "MCP 的核心设计理念", breakdown: { root: "MCP" }, explanation: "就像 USB 设备插上就能用，MCP 工具配置好就能被 AI 调用无需为每个 AI 工具单独适配。" }
    ],
    quiz: { question: "MCP 被形象地比喻为什么？", options: ["AI 的大脑", "AI 世界的 USB 接口", "一种编程语言", "一个操作系统"], correctAnswer: 1 }
  },
  {
    id: 22, root: "Agent Skills", origin: "AI核心技术",
    meaning: "给 AI 准备的可复用专业'技能包'",
    description: "Agent Skills（智能体技能）是为 AI 预制的专业能力模块，包含特定领域的指令、脚本、工作流和最佳实践。你可以理解为 AI 的'工具箱'——每个 Skill 就是一个专业工具，让 AI 快速获得某领域的专业能力而不需从头学习。例如'知识网站生成 Skill'教 AI 创建学习网站，'数据库优化 Skill'教 AI 分析优化 SQL 查询。",
    examples: [
      { word: "技能配置文件", meaning: "定义 Skill 行为的配置文件", breakdown: { root: "Agent Skills" }, explanation: "一个 Skill 通常包含 Markdown 指令文件，定义任务流程、输入输出格式、质量标准。" },
      { word: "可复用性", meaning: "一个 Skill 可在不同项目中重复使用", breakdown: { root: "Agent Skills" }, explanation: "创建好的 React 组件生成 Skill 可在所有 React 项目中使用，不需每次重新编写指令。" },
      { word: "技能组合", meaning: "多个 Skill 组合完成复杂任务", breakdown: { root: "Agent Skills" }, explanation: "全栈项目可同时使用前端 Skill + 后端 Skill + 部署 Skill 各司其职协同完成。" }
    ],
    quiz: { question: "Agent Skills 的核心价值？", options: ["替代模型训练", "让 AI 快速获得特定领域专业能力", "减少模型参数", "加快推理速度"], correctAnswer: 1 }
  },
  {
    id: 23, root: "RAG 检索增强生成", origin: "AI核心技术",
    meaning: "AI 先检索外部知识库再生成回答",
    description: "RAG（Retrieval-Augmented Generation）解决了 AI 的'知识截止'和'幻觉'两大痛点。工作原理：提问时系统先从外部知识库（文档、代码库、数据库）检索相关内容，将结果作为上下文提供给 AI，AI 基于这些参考资料生成回答。就像开卷考试——AI 可以参考资料而不是只靠记忆。在 AI 编程中 RAG 让 AI 能参考项目代码风格来生成代码。",
    examples: [
      { word: "代码库索引", meaning: "将项目代码建立向量索引供 AI 检索", breakdown: { root: "RAG" }, explanation: "Cursor 的 @codebase 功能就是 RAG——将代码库建立索引，AI 提问时先检索相关代码再回答。" },
      { word: "文档知识库", meaning: "将项目文档作为 AI 参考资料", breakdown: { root: "RAG" }, explanation: "将 API 文档、设计文档导入知识库，AI 回答时优先参考这些文档减少幻觉。" },
      { word: "向量数据库", meaning: "存储和检索文本向量的专用数据库", breakdown: { root: "RAG" }, explanation: "Pinecone、Chroma 等将文本转化为数学向量存储，能快速找到语义相似的内容供 AI 参考。" }
    ],
    quiz: { question: "RAG 技术最像哪种考试方式？", options: ["闭卷考试", "开卷考试", "口头面试", "实操考试"], correctAnswer: 1 }
  },
  {
    id: 24, root: "深度思考", origin: "AI核心技术",
    meaning: "AI 在输出答案前先进行内部推理",
    description: "深度思考（Deep Thinking / Extended Thinking）是新一代 AI 模型的内置能力。启用后模型在回答前先进行内部推理——分析问题、考虑多种方案、权衡利弊，给出更深思熟虑的回答。特别适合复杂编程任务：系统架构设计、算法优化、疑难 Bug 排查。OpenAI o1/o3、Claude Extended Thinking 都支持此能力。代价是响应更长、成本更高。",
    examples: [
      { word: "OpenAI o1/o3", meaning: "OpenAI 的推理增强模型", breakdown: { root: "深度思考" }, explanation: "o1 和 o3 在回答前花更长时间思考，在数学、编程和逻辑推理方面显著优于普通模型。" },
      { word: "Extended Thinking", meaning: "Claude 的深度思考模式", breakdown: { root: "深度思考" }, explanation: "开启后 Claude 显示思考过程，你能看到它分析问题的思路，最终回答更加严谨。" },
      { word: "思考预算", meaning: "限制 AI 深度思考的 Token 消耗量", breakdown: { root: "深度思考" }, explanation: "深度思考会消耗额外 Token，可设置'思考预算'平衡回答质量和成本。" }
    ],
    quiz: { question: "深度思考的代价是什么？", options: ["回答质量下降", "响应时间更长成本更高", "模型参数减少", "上下文窗口缩小"], correctAnswer: 1 }
  },
  {
    id: 25, root: "ReAct 推理与行动", origin: "AI核心技术",
    meaning: "AI 交替进行推理和行动的核心工作范式",
    description: "ReAct（Reasoning + Acting）是 AI 智能体的核心工作机制，将思考和行动交替进行：AI 先推理分析当前情况（Thought），决定执行行动（Action），观察结果（Observation），再根据观察进行新一轮推理。'思考 → 行动 → 观察 → 再思考'循环持续直到任务完成。这就是 Cursor Agent、Claude Code 处理复杂任务时的底层逻辑。",
    examples: [
      { word: "思考阶段", meaning: "AI 分析当前状态并制定计划", breakdown: { root: "ReAct" }, explanation: "AI 思考：'用户要修复登录 Bug，我需要先查看登录相关的代码文件...'" },
      { word: "行动阶段", meaning: "AI 执行具体操作", breakdown: { root: "ReAct" }, explanation: "AI 行动：打开 auth.js 文件，搜索 login 函数，读取代码内容。" },
      { word: "观察阶段", meaning: "AI 检查行动结果", breakdown: { root: "ReAct" }, explanation: "AI 观察：'发现 login 函数缺少密码加密步骤，这就是 Bug 原因，接下来添加加密逻辑...'" }
    ],
    quiz: { question: "ReAct 的完整循环顺序？", options: ["行动→思考→观察", "思考→行动→观察→再思考", "观察→行动→思考", "行动→观察→行动"], correctAnswer: 1 }
  },
  {
    id: 26, root: "IDE 集成开发环境", origin: "开发工具",
    meaning: "集编辑、调试、终端等功能于一体的编程工具",
    description: "IDE（Integrated Development Environment）是程序员的主力工具，将代码编辑、语法高亮、自动补全、调试、终端、版本控制等功能集成在一个界面。在 AI 编程时代 IDE 更加重要——它是 AI 编程助手的宿主。VS Code 最流行，Cursor 是深度集成 AI 的新一代 IDE，JetBrains 系列也在积极集成 AI 功能。",
    examples: [
      { word: "VS Code", meaning: "微软开源的轻量级 IDE", breakdown: { root: "IDE" }, explanation: "VS Code 通过丰富扩展生态支持几乎所有编程语言，搭配 Copilot 可实现 AI 辅助编程。" },
      { word: "Cursor", meaning: "内置 AI 的新一代 IDE", breakdown: { root: "IDE" }, explanation: "基于 VS Code 构建，原生集成 AI 对话、代码补全、Agent Mode 等功能，是目前最热门的 AI IDE。" },
      { word: "CodeBuddy", meaning: "腾讯推出的 AI 编程助手", breakdown: { root: "IDE" }, explanation: "提供代码补全、对话式编程、Agent 模式等功能，支持 VS Code 扩展和独立 IDE 两种形态。" }
    ],
    quiz: { question: "Cursor 的底层基于哪个 IDE 构建？", options: ["IntelliJ", "VS Code", "Eclipse", "Vim"], correctAnswer: 1 }
  },
  {
    id: 27, root: "零代码平台", origin: "开发工具",
    meaning: "无需写代码即可创建应用的在线平台",
    description: "零代码平台让没有编程基础的人也能通过自然语言描述或拖拽界面创建应用。AI 时代的零代码平台更强大——描述想要什么应用就能自动生成前端、后端和数据库。Bolt.new、v0、Lovable 是代表性平台。适合快速验证想法和简单应用，但对复杂业务逻辑支持有限。",
    examples: [
      { word: "Bolt.new", meaning: "StackBlitz 推出的 AI 全栈开发平台", breakdown: { root: "零代码平台" }, explanation: "支持一句话生成完整 Web 应用含前后端和数据库，可直接在浏览器中运行部署。" },
      { word: "v0 by Vercel", meaning: "Vercel 推出的 AI UI 生成平台", breakdown: { root: "零代码平台" }, explanation: "专注 UI 生成，描述想要的界面组件就能生成基于 React + Tailwind 的高质量代码。" },
      { word: "Lovable", meaning: "面向非技术人员的 AI 应用构建平台", breakdown: { root: "零代码平台" }, explanation: "强调'人人都能做应用'，通过对话式交互帮助用户构建完整 Web 应用。" }
    ],
    quiz: { question: "零代码平台最适合什么场景？", options: ["大型企业核心系统", "快速验证产品想法", "操作系统开发", "数据库内核优化"], correctAnswer: 1 }
  },
  {
    id: 28, root: "代码补全", origin: "开发工具",
    meaning: "AI 根据上下文自动预测并补全代码",
    description: "代码补全是 AI 编程最基础也最高频的功能。打字时 AI 根据上下文预测接下来要写的代码以灰色提示显示，按 Tab 键接受。从单行补全到多行函数生成，AI 补全从'自动补完变量名'进化为'理解意图生成代码块'。GitHub Copilot 数据显示约 30% 的代码由 AI 补全生成。",
    examples: [
      { word: "行内补全", meaning: "AI 补全当前行的代码", breakdown: { root: "代码补全" }, explanation: "输入 'const users = await db.query(' 时，AI 自动补全 SQL 查询语句和参数。" },
      { word: "多行补全", meaning: "AI 一次生成多行代码", breakdown: { root: "代码补全" }, explanation: "输入一个函数签名后，AI 可以自动生成整个函数体包括逻辑实现和错误处理。" },
      { word: "Tab 接受", meaning: "按 Tab 键接受 AI 的代码建议", breakdown: { root: "代码补全" }, explanation: "AI 建议以灰色半透明文字显示，按 Tab 接受，按 Esc 拒绝，按 Alt+] 查看下一个建议。" }
    ],
    quiz: { question: "大约多少比例的代码由 AI 补全？", options: ["5%", "15%", "30%", "80%"], correctAnswer: 2 }
  },
  {
    id: 29, root: "代码审查", origin: "开发工具",
    meaning: "检查代码质量、Bug 和安全问题的过程",
    description: "代码审查（Code Review）发现 Bug、安全漏洞、性能问题和不规范写法的重要环节。AI 辅助审查能快速扫描整个代码库发现潜在问题并给出修改建议。但 AI 审查不能完全替代人工——它擅长发现模式化问题（SQL 注入、未处理异常），但对业务逻辑和架构设计的判断仍需人类把关。",
    examples: [
      { word: "静态分析", meaning: "不运行代码就能发现问题", breakdown: { root: "代码审查" }, explanation: "AI 可通过静态分析发现未使用变量、可能的空指针、不安全的类型转换等问题。" },
      { word: "安全扫描", meaning: "检查代码中的安全漏洞", breakdown: { root: "代码审查" }, explanation: "AI 能识别 SQL 注入、XSS 攻击、硬编码密码等安全问题并建议修复方案。" },
      { word: "PR Review", meaning: "在代码合并前进行审查", breakdown: { root: "代码审查" }, explanation: "GitHub AI 助手可自动审查 Pull Request，指出问题建议改进帮助维护者提高审查效率。" }
    ],
    quiz: { question: "AI 代码审查的局限性？", options: ["速度太慢", "不擅长业务逻辑和架构判断", "只能审查 Python", "无法发现任何 Bug"], correctAnswer: 1 }
  },
  {
    id: 30, root: "Linter", origin: "开发工具",
    meaning: "自动检查代码语法错误和风格问题的工具",
    description: "Linter 是静态代码分析工具，自动检查语法错误、风格不一致、潜在 Bug 等问题并实时提醒。名字来源于 1978 年的 Unix 工具 lint。常见 Linter 有 ESLint（JavaScript）、Pylint（Python）等。在 AI 编程中 Linter 是验证 AI 生成代码质量的重要防线——AI 写的代码也需通过 Linter 检查。",
    examples: [
      { word: "ESLint", meaning: "最流行的 JavaScript/TypeScript Linter", breakdown: { root: "Linter" }, explanation: "ESLint 检查未使用变量、缺少分号、不一致缩进等问题，并支持自定义规则。" },
      { word: "自动修复", meaning: "Linter 自动修复可安全修正的问题", breakdown: { root: "Linter" }, explanation: "'eslint --fix' 自动修复格式问题如缩进分号，但逻辑问题仍需手动修复。" },
      { word: "规则配置", meaning: "根据项目需要自定义 Linter 规则", breakdown: { root: "Linter" }, explanation: "通过 .eslintrc 配置统一编码规范如'使用单引号'、'禁止 console.log'。" }
    ],
    quiz: { question: "Linter 的名字来源于什么？", options: ["一种编程语言", "1978 年的 Unix lint 工具", "一位程序员名字", "一种设计模式"], correctAnswer: 1 }
  }
];

export { WordRoots_Part3 };
