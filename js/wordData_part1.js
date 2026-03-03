const WordRoots_Part1 = [
  {
    id: 1, root: "人工智能 (AI)", origin: "AI基础概念",
    meaning: "计算机模拟人类智能的技术总称",
    description: "人工智能（Artificial Intelligence）是计算机科学的一个分支，致力于让机器模拟人类的思维和行为能力。在编程领域，AI 就像一位全天候在线的编程助手，能够理解你的意图、帮你写代码、排查 Bug、设计方案。从早期的规则匹配到如今的深度学习，AI 已经从'按规则办事的机器人'进化为'能理解上下文的思考者'。目前 AI 编程助手（如 GitHub Copilot、Cursor、CodeBuddy）已经深入日常开发流程，成为程序员的标配工具。",
    examples: [
      { word: "GitHub Copilot", meaning: "微软推出的 AI 代码补全工具", breakdown: { root: "人工智能" }, explanation: "Copilot 内嵌在 VS Code 中，能根据注释和上下文自动补全代码，输入 '// 计算斐波那契数列' 就能生成完整函数。" },
      { word: "ChatGPT", meaning: "OpenAI 推出的对话式 AI 系统", breakdown: { root: "人工智能" }, explanation: "ChatGPT 能回答编程问题、解释代码含义、生成代码片段，是程序员日常问答的常用工具。" },
      { word: "DeepSeek", meaning: "国产开源大语言模型", breakdown: { root: "人工智能" }, explanation: "DeepSeek 以高性价比和开源策略著称，适合开发者在本地部署或在国内项目中集成使用。" }
    ],
    quiz: { question: "以下哪项最准确地描述了 AI 在编程中的角色？", options: ["完全替代程序员", "24小时在线的编程助手", "只能写简单脚本", "一种编程语言"], correctAnswer: 1 }
  },
  {
    id: 2, root: "大语言模型 (LLM)", origin: "AI基础概念",
    meaning: "能理解和生成自然语言的大型 AI 系统",
    description: "大语言模型（Large Language Model）是一类拥有海量参数的深度学习模型，通过在互联网规模的文本数据上训练，具备了理解和生成自然语言的能力。'大'指的是参数量巨大——从数十亿到数千亿不等。参数越多，模型通常越聪明，但也更耗费计算资源。代表性的 LLM 包括 GPT-4、Claude、DeepSeek、Gemini 等。LLM 是 AI 编程的核心引擎，代码补全、对话式编程、代码审查等功能背后都是 LLM 在驱动。",
    examples: [
      { word: "GPT-4", meaning: "OpenAI 推出的第四代大语言模型", breakdown: { root: "大语言模型" }, explanation: "GPT-4 拥有超强的多任务处理能力，能写代码、做数学题、分析图像，是 ChatGPT Plus 和 Copilot 背后的大脑。" },
      { word: "Claude", meaning: "Anthropic 公司推出的 AI 模型", breakdown: { root: "大语言模型" }, explanation: "Claude 以长上下文窗口和安全可控著称，Claude 3.5 Sonnet 在编程任务上表现优异，是 Cursor 等工具的首选模型。" },
      { word: "Gemini", meaning: "Google 推出的多模态大语言模型", breakdown: { root: "大语言模型" }, explanation: "Gemini 能同时处理文本、图像、音频和视频，是 Google 全系产品的 AI 核心。" }
    ],
    quiz: { question: "大语言模型中的'大'主要指什么？", options: ["模型占用的硬盘空间大", "模型的参数量巨大", "训练时间特别长", "能处理的文件大"], correctAnswer: 1 }
  },
  {
    id: 3, root: "Token", origin: "AI基础概念",
    meaning: "AI 处理文本的最小单位，也是计费单位",
    description: "Token 是大语言模型处理文本时的最小单元，可以理解为'词块'。英文中一个单词通常是 1 个 Token，而中文 1 个汉字大约对应 1~2 个 Token。Token 不仅是模型理解文本的基础单位，更是 AI 服务商的计费标准。例如 GPT-4 的定价是每百万输入 Token 约 $10。理解 Token 有助于控制 AI 使用成本和优化提示词长度。",
    examples: [
      { word: "Token 计数器", meaning: "计算文本包含多少 Token 的工具", breakdown: { root: "Token" }, explanation: "OpenAI 提供了 Tokenizer 工具，'Hello World' = 2 个 Token，'你好世界' ≈ 4 个 Token。" },
      { word: "上下文长度限制", meaning: "模型一次对话能处理的最大 Token 数", breakdown: { root: "Token" }, explanation: "GPT-4 Turbo 支持 128K Token 的上下文窗口，相当于约 300 页文档。" },
      { word: "Token 消耗优化", meaning: "减少不必要的 Token 使用以节省成本", breakdown: { root: "Token" }, explanation: "精简提示词、减少冗余上下文、使用更便宜的模型处理简单任务，都是常见的优化策略。" }
    ],
    quiz: { question: "中文'你好世界'大约对应多少个 Token？", options: ["1 个", "2 个", "4 个", "8 个"], correctAnswer: 2 }
  },
  {
    id: 4, root: "模型参数", origin: "AI基础概念",
    meaning: "模型在训练过程中学到的可调节数值",
    description: "模型参数就是 AI 在训练中学到的'知识点'，每个参数都是一个可以微调的数值，共同决定了模型的行为和能力。你可以把参数想象成大脑中的突触连接——连接越多、越精细，能力就越强。GPT-3 有 1750 亿个参数，GPT-4 据传超过 1 万亿。参数量越大，模型通常越聪明，但对应的训练和推理成本也指数级增长。",
    examples: [
      { word: "7B 模型", meaning: "拥有 70 亿参数的模型", breakdown: { root: "模型参数" }, explanation: "7B 模型如 Llama 2-7B 可在消费级 GPU 上运行，适合本地部署和个人使用。" },
      { word: "70B 模型", meaning: "拥有 700 亿参数的模型", breakdown: { root: "模型参数" }, explanation: "70B 模型需要多卡 GPU 集群才能运行，但推理能力更强，适合企业级应用。" },
      { word: "参数效率", meaning: "用更少的参数达到更好的效果", breakdown: { root: "模型参数" }, explanation: "DeepSeek-V2 通过 MoE 架构在更少激活参数下实现接近大模型的性能。" }
    ],
    quiz: { question: "以下关于模型参数的说法，哪个是正确的？", options: ["参数越少模型越好", "参数只影响训练不影响推理", "参数越多能力越强但成本越高", "所有模型参数量都一样"], correctAnswer: 2 }
  },
  {
    id: 5, root: "训练与推理", origin: "AI基础概念",
    meaning: "训练是 AI 学习知识的过程，推理是 AI 运用知识的过程",
    description: "训练和推理是 AI 的两个核心阶段。训练（Training）就像上学——AI 从海量数据中学习模式和规律，需要大量 GPU 和数据（通常花费数百万美元）。推理（Inference）就像考试——训练好的模型接收输入快速给出回答。每次在 ChatGPT 提问，AI 做的就是推理。训练是一次性投资，推理是持续消耗。",
    examples: [
      { word: "预训练", meaning: "在海量通用数据上进行的初始训练", breakdown: { root: "训练与推理" }, explanation: "GPT-4 的预训练使用了互联网上数万亿 Token 的文本数据，耗时数月、花费超过 1 亿美元。" },
      { word: "推理延迟", meaning: "AI 响应用户请求所需的时间", breakdown: { root: "训练与推理" }, explanation: "代码补全要求毫秒级响应，而复杂代码生成可以容忍几秒延迟。" },
      { word: "GPU 推理加速", meaning: "使用 GPU 加速 AI 模型的推理", breakdown: { root: "训练与推理" }, explanation: "NVIDIA A100/H100 GPU 是主流推理加速硬件，本地跑 7B 模型至少需要 8GB 显存的 GPU。" }
    ],
    quiz: { question: "你在 ChatGPT 输入问题并获得回答，这个过程属于？", options: ["训练阶段", "推理阶段", "微调阶段", "部署阶段"], correctAnswer: 1 }
  },
  {
    id: 6, root: "微调 (Fine-tuning)", origin: "AI基础概念",
    meaning: "在预训练模型基础上用特定数据继续训练",
    description: "微调是让通用 AI 变成领域专家的关键技术。预训练是上完通识教育（大学本科），微调是读研究生（专攻某个方向）。通过在特定领域的数据上继续训练，模型能学会专业术语、行业规范和最佳实践。用公司内部代码库微调后的模型能生成更符合团队编码风格的代码。微调成本远低于从头训练，通常几百到几千美元。",
    examples: [
      { word: "LoRA 微调", meaning: "一种高效的低资源微调方法", breakdown: { root: "微调" }, explanation: "LoRA 只调整模型的一小部分参数，极大降低了微调成本，让普通开发者也能微调大模型。" },
      { word: "指令微调", meaning: "用指令-响应对微调使模型更好地遵循指令", breakdown: { root: "微调" }, explanation: "ChatGPT 就是在 GPT 基础上通过指令微调 + RLHF 训练出来的。" },
      { word: "领域微调", meaning: "用特定行业数据微调通用模型", breakdown: { root: "微调" }, explanation: "医疗、法律、金融等行业会用领域数据微调模型，使其理解专业术语。" }
    ],
    quiz: { question: "微调最适合以下哪种场景？", options: ["从零构建全新 AI", "让通用模型适应特定领域", "增加模型参数量", "降低模型推理速度"], correctAnswer: 1 }
  },
  {
    id: 7, root: "上下文窗口", origin: "AI基础概念",
    meaning: "AI 一次对话中能'记住'的最大内容量",
    description: "上下文窗口（Context Window）是 AI 模型一次能处理的最大 Token 数量，决定了它能'看到'多少信息。窗口越大，AI 能记住更多对话历史、分析更多代码。你可以把它想象成 AI 的'工作台'——工作台越大，能同时摊开的资料就越多。GPT-4 Turbo 128K Token，Claude 3 达到 200K Token。窗口大小直接影响 AI 编程体验。",
    examples: [
      { word: "4K 上下文", meaning: "早期 GPT-3.5 的上下文窗口大小", breakdown: { root: "上下文窗口" }, explanation: "4K Token 只够约 3000 个英文单词，处理大型代码文件时经常'记不住'前面的代码。" },
      { word: "128K 上下文", meaning: "GPT-4 Turbo 的上下文窗口大小", breakdown: { root: "上下文窗口" }, explanation: "128K Token 可装下一整本小说或中型项目的核心代码，让 AI 能理解完整项目上下文。" },
      { word: "上下文溢出", meaning: "输入内容超过模型上下文窗口限制", breakdown: { root: "上下文窗口" }, explanation: "超过窗口时模型会丢失早期信息，解决方案包括精简输入、使用 RAG 或切换更大窗口的模型。" }
    ],
    quiz: { question: "上下文窗口越大的好处是什么？", options: ["模型训练更快", "能记住更多对话和代码", "生成速度更快", "费用更低"], correctAnswer: 1 }
  },
  {
    id: 8, root: "提示词 (Prompt)", origin: "提示词工程",
    meaning: "给 AI 的指令文本，质量直接决定输出质量",
    description: "提示词（Prompt）是你给 AI 的指令——你怎么问，AI 就怎么答。好的提示词应该具体、明确、包含充分背景。'帮我写个函数'不如'用 Python 写一个函数，接受一个整数列表，返回偶数，用列表推导式加类型注解和文档字符串'。掌握提示词技巧是 AI 编程的第一项核心技能。",
    examples: [
      { word: "模糊提示词", meaning: "缺乏具体信息的指令", breakdown: { root: "提示词" }, explanation: "'帮我写个网站' 是模糊的提示词，AI 不知道要什么类型、技术栈和核心功能。" },
      { word: "结构化提示词", meaning: "按固定格式组织的高质量指令", breakdown: { root: "提示词" }, explanation: "好的结构：角色设定 + 任务描述 + 输入输出格式 + 约束条件 + 示例。" },
      { word: "迭代式提示", meaning: "通过多轮对话逐步完善 AI 的输出", breakdown: { root: "提示词" }, explanation: "先让 AI 写框架，再优化细节，最后补充边界情况。渐进式提示比一次性写完效果更好。" }
    ],
    quiz: { question: "以下哪种提示词写法最有效？", options: ["帮我写代码", "写个排序算法", "用 Python 实现快速排序，包含注释和测试用例", "排序"], correctAnswer: 2 }
  },
  {
    id: 9, root: "系统提示词", origin: "提示词工程",
    meaning: "设定 AI 角色和行为规则的隐藏指令",
    description: "系统提示词（System Prompt）是预设给 AI 的'人设卡片'，定义 AI 的角色身份、回答风格和行为边界，对用户不可见但全程生效。例如'你是一位资深 Java 架构师，所有代码遵循 Spring Boot 最佳实践'。Cursor 的 .cursorrules 文件本质上就是系统提示词，告诉 AI 项目规范。",
    examples: [
      { word: "角色设定", meaning: "在系统提示词中定义 AI 身份", breakdown: { root: "系统提示词" }, explanation: "'你是精通 React 和 TypeScript 的前端工程师' 让 AI 回答更专业聚焦。" },
      { word: ".cursorrules", meaning: "Cursor IDE 的项目级系统提示词", breakdown: { root: "系统提示词" }, explanation: "在项目根目录创建 .cursorrules 文件定义技术栈和规范，Cursor 会自动作为系统提示词。" },
      { word: "CLAUDE.md", meaning: "Claude Code 的项目级配置文件", breakdown: { root: "系统提示词" }, explanation: "与 .cursorrules 类似，告诉 Claude 项目背景、规范和注意事项。" }
    ],
    quiz: { question: "系统提示词的特点是什么？", options: ["用户可随时修改", "对用户可见", "在整个对话中持续生效", "每次对话后自动清除"], correctAnswer: 2 }
  },
  {
    id: 10, root: "思维链 (CoT)", origin: "提示词工程",
    meaning: "引导 AI 一步步展示推理过程的提示技术",
    description: "思维链（Chain of Thought, CoT）通过要求 AI '一步一步思考'来提升复杂任务的准确性。就像老师要求学生写解题步骤——展示推理过程让结果更可靠，也方便验证 AI 思路。在编程中让 AI 先分析需求、再设计方案、然后写代码、最后检查边界情况。一句'Let's think step by step'就能显著提升输出质量。",
    examples: [
      { word: "逐步推理", meaning: "让 AI 展示每步思考过程", breakdown: { root: "思维链" }, explanation: "'请一步步分析这段代码的问题'，AI 会先理解功能再逐行检查逻辑最后给出修改建议。" },
      { word: "分步规划", meaning: "让 AI 先制定计划再执行", breakdown: { root: "思维链" }, explanation: "在复杂任务中先让 AI 列出实现步骤，再逐步执行效果更好。" },
      { word: "自我反思", meaning: "让 AI 检查自己的回答", breakdown: { root: "思维链" }, explanation: "在提示词末尾加'请检查你的回答是否有错误'，能触发 AI 自我审查减少低级错误。" }
    ],
    quiz: { question: "思维链提示最适合什么场景？", options: ["简单问候对话", "复杂算法设计和 Bug 分析", "查询天气", "翻译单词"], correctAnswer: 1 }
  }
];

export { WordRoots_Part1 };
