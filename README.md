# 技术日刊

北京时间 2027/1/1 10:51:55 更新 · 每天早晚检查更新 · [打开网页版](https://ni-haoyang.github.io/tech-daily/) · [订阅 RSS](https://ni-haoyang.github.io/tech-daily/rss.xml) · [六个分栏 OPML](https://ni-haoyang.github.io/tech-daily/subscriptions.opml)

[LeRobot](#robot) · [阮一峰科技周刊](#weekly) · [GitHub Trending](#git) · [Hugging Face Spaces](#space) · [Anthropic Engineering](#anth) · [OpenCode](#code)

## 六源速览

**LeRobot**　**[如何读取超过 100 TB 的机器人数据？](<https://huggingface.co/blog/lerobot/streaming-dataloader>)**　2026-12-22

训练机器人时，本地硬盘装不下整个数据集怎么办？LeRobot 团队分享了边训练边读取数据的做法。

**阮一峰科技周刊**　**[第 425 期 · 数学末日](<https://github.com/ruanyf/weekly/blob/master/docs/issue-425.md>)**　2026-12-25

从一张记录数学难题进展的方格图出发，讨论 AI 如何影响数学研究。

**GitHub Trending**　**[agent-sprite-forge](<https://github.com/0x0funky/agent-sprite-forge>)**

Agent skills that turn a request into 2D game art: characters, moves, maps, and now whole games you can play in the browser.

**Hugging Face Spaces**　**[Local LLM Leaderboard](<https://huggingface.co/spaces/OpenEvals/local-llm-leaderboard>)**

比较本地大模型的量化版本与微调版本在智能体任务中的表现。

**Anthropic Engineering**　**[把消息 API 从 Python 迁移到 Rust](<https://www.anthropic.com/research/migrating-api-to-rust>)**　2026-11-25

工程团队复盘如何在保持原有接口的同时迁移服务。适合关注后端性能、测试和部署的读者。

**OpenCode**　**[v2.7.0 · 在 Code Mode 里调用 OpenCode](<https://opencode.ai/changelog/v2.7.0>)**　2026-12-29

脚本可按权限调用指定 API。后台任务的状态同步和桌面端表格显示也有改进。

<a id="robot"></a>

## LeRobot

采集于 2027/1/1 10:51:55

**[如何读取超过 100 TB 的机器人数据？](<https://huggingface.co/blog/lerobot/streaming-dataloader>)**　2026-12-22

训练机器人时，本地硬盘装不下整个数据集怎么办？LeRobot 团队分享了边训练边读取数据的做法。

**[用一句话指挥机器人](<https://huggingface.co/blog/lerobot/language-conditioned-policies>)**　2026-12-21

人说“把杯子放进水槽”，机器人如何从画面判断下一步？对照仿真演示，看看规划模型和动作模型怎样配合。

**[给机器人示范数据加上语言标注](<https://huggingface.co/blog/lerobot/robots-that-talk>)**　2026-12-21

把一句任务指令拆成不同阶段，标注每段动作对应的语言，观察机器人训练样本长什么样。

**[机器人怎样学会叠衣服？](<https://huggingface.co/blog/lerobot/robot-folding>)**　2026-12-21

从采集双臂操作示范到训练和评估，看看怎样把叠衣服变成一个可以复现的机器人学习项目。

**[LeRobot v0.7.0 的主要变化](<https://huggingface.co/blog/lerobot/lerobot-release-v070>)**　2026-11-05

新版支持流式读取大型数据集，也加入了用语言引导机器人动作的能力。

[回到顶部](#技术日刊)

<a id="weekly"></a>

## 阮一峰科技周刊

采集于 2027/1/1 10:51:55

**[第 425 期 · 数学末日](<https://github.com/ruanyf/weekly/blob/master/docs/issue-425.md>)**　2026-12-25

从一张记录数学难题进展的方格图出发，讨论 AI 如何影响数学研究。

**[第 424 期 · Awesome 仓库不再 awesome](<https://github.com/ruanyf/weekly/blob/master/docs/issue-424.md>)**　2026-12-18

收藏的技术清单还能用多久？这一期讨论开源资源合集中常见的过时、筛选和维护问题。

**[第 423 期 · 密码学发生了什么事](<https://github.com/ruanyf/weekly/blob/master/docs/issue-423.md>)**　2026-12-11

这里记录每周值得分享的科技内容，周五发布。...

**[第 422 期 · Anthropic 员工如何看待 AI](<https://github.com/ruanyf/weekly/blob/master/docs/issue-422.md>)**　2026-12-04

从一位参与模型安全工作的研究者的访谈，了解 AI 团队怎样看待技术变化和自己的工作。

**[第 421 期 · AI 的疯狂造富](<https://github.com/ruanyf/weekly/blob/master/docs/issue-421.md>)**

阮一峰整理的每周技术见闻、开源工具和学习资源。

**[第 420 期 · 最分心的一年](<https://github.com/ruanyf/weekly/blob/master/docs/issue-420.md>)**

阮一峰整理的每周技术见闻、开源工具和学习资源。

**[第 419 期 · 机房来了，写字楼走了](<https://github.com/ruanyf/weekly/blob/master/docs/issue-419.md>)**

阮一峰整理的每周技术见闻、开源工具和学习资源。

**[第 418 期 · 如果科技停止在21世纪初](<https://github.com/ruanyf/weekly/blob/master/docs/issue-418.md>)**

阮一峰整理的每周技术见闻、开源工具和学习资源。

**[第 417 期 · 不要让 AI 代表你](<https://github.com/ruanyf/weekly/blob/master/docs/issue-417.md>)**

阮一峰整理的每周技术见闻、开源工具和学习资源。

**[第 416 期 · 编程已经面目全非](<https://github.com/ruanyf/weekly/blob/master/docs/issue-416.md>)**

阮一峰整理的每周技术见闻、开源工具和学习资源。

[回到顶部](#技术日刊)

<a id="git"></a>

## GitHub Trending

采集于 2027/1/1 10:51:55

**[agent-sprite-forge](<https://github.com/0x0funky/agent-sprite-forge>)**

Agent skills that turn a request into 2D game art: characters, moves, maps, and now whole games you can play in the browser.

**[skills](<https://github.com/mattpocock/skills>)**

开发者公开的编程智能体技能集。可以从具体的 SKILL.md 学习如何把日常工程经验写成可复用的步骤。

**[shannon](<https://github.com/KeygraphHQ/shannon>)**

Shannon is an AI pentester for web applications and APIs. It analyzes your source code, identifies attack vectors, and executes real exploits to prove vulnerabilities before they reach production.

**[MinerU](<https://github.com/opendatalab/MinerU>)**

Transforms complex documents like PDFs and Office docs into LLM-ready markdown/JSON for your Agentic workflows.

**[maigret](<https://github.com/soxoj/maigret>)**

🕵️‍♂️ Collect a dossier on a person by username from 30K websites

**[firecrawl](<https://github.com/firecrawl/firecrawl>)**

Firecrawl is the knowledge infrastructure to make your agents smarter. It connects your agents to the web, and to Alexandria, our library of everything else.

**[Raea](<https://github.com/shinyobjectz/raea>)**

使用 React 和 TypeScript 描述图像、动画与三维内容，在本机 GPU 上渲染。

**[hatchet](<https://github.com/hatchet-dev/hatchet>)**

🪓 An orchestration engine for background tasks, AI agents, and durable workflows

**[deer-flow](<https://github.com/bytedance/deer-flow>)**

An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories, tools, skill, subagents and message gateway, it handles different levels of tasks that could take minutes to

**[nv-uefi-unlocker](<https://github.com/physicsdolphin/nv-uefi-unlocker>)**

UEFI pre-driver NVIDIA GPU unlocker ( SS+rebar+GPC/TPC etc.) for Windows Linux Hackintosh and all EFI-bootable system (Rust): SEC2 scrubber -&gt; FWSEC/WPR2 -&gt; signed Booter -&gt; general-purpose arbitrary-PLM-attack falcgen-payload. Ve

[回到顶部](#技术日刊)

<a id="space"></a>

## Hugging Face Spaces

采集于 2027/1/1 10:51:55

**[Local LLM Leaderboard](<https://huggingface.co/spaces/OpenEvals/local-llm-leaderboard>)**

比较本地大模型的量化版本与微调版本在智能体任务中的表现。

**[Wan2.2 14B Custom Lora,Fast Options, ZeroGPU cost, settings profiles](<https://huggingface.co/spaces/Ridinthatjawn/Wan_2.2_I2V_14B_Custom_Lora>)**



**[BFS Best Face Swap](<https://huggingface.co/spaces/hugging-apps/bfs-best-face-swap>)**

Head swap with the BFS LoRA on Qwen-Image-2.1 (+turbo)

**[Harness Leaderboard](<https://huggingface.co/spaces/harness-hub/harness-leaderboard>)**

Which coding-agent harness should you use for your model?

**[TinyASR](<https://huggingface.co/spaces/mrfakename/tinyasr>)**

Live speech to text in 70+ languages, in your browser

**[NeuTTS Mini 1](<https://huggingface.co/spaces/neuphonic/neutts-mini-1>)**

Ultra-fast CPU TTS: 9 languages, cloning, word timestamps.

**[QIE-2511 Rapid-AIO LoRAs Fast (Experimental)](<https://huggingface.co/spaces/PGausL/Qwen-Image-Edit-Rapid-AIO-Loras-Experimental>)**

Demo of the Collection of Qwen Image Edit LoRAs

**[Wan2.2 14B Fast Preview \[NEW\]](<https://huggingface.co/spaces/Tbill7787/wan2-2-i2v-v3jm>)**



**[Krea 2 Turbo Revamped: Image Editor](<https://huggingface.co/spaces/Zenx122/Krea2T-Revamped>)**

Edit one image from a prompt. Keep the look consistent.

**[Viggle Turbo for Qwen-Image-2.1](<https://huggingface.co/spaces/Viggle/Qwen-Image-2.1-viggle-turbo>)**

6-step Qwen-Image-2.1, T2I + editing, vs-base comparison

[回到顶部](#技术日刊)

<a id="anth"></a>

## Anthropic Engineering

采集于 2027/1/1 10:51:55

**[把消息 API 从 Python 迁移到 Rust](<https://www.anthropic.com/research/migrating-api-to-rust>)**　2026-11-25

工程团队复盘如何在保持原有接口的同时迁移服务。适合关注后端性能、测试和部署的读者。

**[智能体如何决定该记住什么？](<https://www.anthropic.com/research/components-of-agent-memory>)**　2026-11-06

保存所有对话会带来大量噪声。文章讨论智能体如何筛选经验、整理记忆并修正错误。

**[Redesigning source control at Anthropic](<https://www.anthropic.com/research/redesigning-source-control>)**



**[如何设计有效的 AI 安全评测](<https://www.anthropic.com/research/building-strong-safety-evaluations>)**　2026-11-13

了解团队如何设计评测，判断一个模型在不同使用条件下的实际表现。

**[How we contain Claude across products](<https://www.anthropic.com/research/how-we-contain-claude>)**



**[An update on recent Claude Code quality reports](<https://www.anthropic.com/research/april-23-postmortem>)**



**[Scaling Managed Agents: Decoupling the brain from the hands](<https://www.anthropic.com/research/managed-agents>)**



**[How we built Claude Code auto mode: a safer way to skip permissions](<https://www.anthropic.com/research/claude-code-auto-mode>)**



**[让智能体持续开发长任务](<https://www.anthropic.com/research/harness-design-long-running-apps>)**　2026-03-24

怎样拆分复杂需求、检查阶段成果并从中断处继续？这篇工程实践讨论了长时间运行的编程任务。

**[Eval awareness in Claude Opus 4.6’s BrowseComp performance](<https://www.anthropic.com/research/eval-awareness-browsecomp>)**



[回到顶部](#技术日刊)

<a id="code"></a>

## OpenCode

采集于 2027/1/1 10:51:55

**[v2.7.0 · 在 Code Mode 里调用 OpenCode](<https://opencode.ai/changelog/v2.7.0>)**　2026-12-29

脚本可按权限调用指定 API。后台任务的状态同步和桌面端表格显示也有改进。

**[v2.6.7 · 导出对话记录，直接预览 HTML](<https://opencode.ai/changelog/v2.6.7>)**　2026-12-22

可以把对话导出为 Markdown 或 JSON，方便整理项目笔记。桌面和网页端都能预览本地 HTML。

**[v2.6.6 · 网页端和远程服务支持图形界面插件](<https://opencode.ai/changelog/v2.6.6>)**　2026-12-20

这一版扩展了实验性界面插件的使用范围，也调整了侧栏分组和媒体浏览体验。

**[v2.6.5 · Configurable Prompt Shortcuts](<https://opencode.ai/changelog/v2.6.5>)**　2026-12-19

In Settings › Shortcuts › Prompt, you can rebind all five send and newline actions, including using Mod+Enter to send and Enter for a newline.

**[v2.6.4 · Sessions sidebar is back and consolidated](<https://opencode.ai/changelog/v2.6.4>)**　2026-12-18

Set it up your way: stick with top Tabs, or flip to the sidebar for a clean, ungrouped list of open tabs in your own order (or all recent sessions). Want more structure? Group open tabs by project, add shared sections, or group Re

**[v2.6.3 · Home is back](<https://opencode.ai/changelog/v2.6.3>)**　2026-12-17

Home returns to the Desktop sidebar and titlebar, listing every project's sessions by day, grouped by server, with Alt+Home / Cmd+B to open it. Settings now lives on Home instead of the sidebar and titlebar.

**[v2.6.1 · Web UI upgrade fixes](<https://opencode.ai/changelog/v2.6.1>)**　2026-12-17

Restore v2.5.1 web tabs and settings, show the real version and channel, and lazy-load secondary Wasm chunks.

**[v2.6.0 · Goodbye Electron: Native Desktop and Web on Rune](<https://opencode.ai/changelog/v2.6.0>)**　2026-12-17

Up to 100× faster, as low as 40 MB CPU / 90 MB GPU in Windows Task Manager, and up to 40% smaller installers. We ditched Electron for Rust on Rune with fluid motion, zero Chromium at launch, automatic v2.5.1 migration, and the sam

**[v2.5.1 · Faster desktop tab strip](<https://opencode.ai/changelog/v2.5.1>)**　2026-12-09

The titlebar tab strip no longer does work per tab for every other tab, so windows with many open tabs stay responsive.

**[v2.5.0 · One connection per remote MCP server](<https://opencode.ai/changelog/v2.5.0>)**　2026-12-09

Remote MCP servers now share one connection across all your open directories instead of opening one per directory, which with many directories open added up to hundreds of connections. Set pool: false on a server to opt out.

[回到顶部](#技术日刊)

