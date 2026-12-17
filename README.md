# X-MACRO-LAB · 显示与 EDID 工具箱

作者：**guochaodongg**（GitHub [@guochaodongg](https://github.com/guochaodongg)）· Display Driver Firmware Engineer —— 显示驱动固件工程师。
本工具服务于显示工程日常：EDID 核对、时序核算、伽马校准、DDC/CI 调机与设备串口调试。

对 [edidcraft.com](https://edidcraft.com/) 全部功能的**完整复刻**：解析（Decoder）、生成（Encoder）、校验（Validator）、时序计算（Timing Calculator），外加一页 EDID 速成课；在此之上又扩了七块内容：**时序对比**（多标准时序与接口带宽核算）、**伽马验证**（CA410 测量数据）、**色彩空间**（CIE 1931 分析转换）、**DDC/CI 控制**（直连显示器读写 VCP）、**串口调试**（普通 / 终端双模式的 COM 口调试台）、**Technology Blog**（显示技术长文专栏）与**成长专栏**（成年人基本功笔记）。

导航按功能域分成八组：**EDID**（解析 / 生成 / 校验 / 学习 EDID / 字段详解）、**PQ**（伽马验证 / 色彩空间）、**DDC/CI**（DDC/CI 控制）、**串口调试**、**Timing**（时序计算 / 时序对比）、**Technology Blog**（九篇技术长文：显示器进阶技术 / DSC / HDMI 2.1 / DP 2.1 / 技术汇编（2026）/ CTS / eDP / 显卡接口矩阵 / 固件架构）、**成长**（成长专栏：成年人基本功 / 30 岁后的职场价值）、**关于**。

- **纯静态**：`index.html` + `css/` + `js/`，可直接放到 GitHub Pages / Cloudflare Pages / 任意静态服务器。
- **前端实现**：解析、生成、校验与时序计算全部由浏览器端 JavaScript 完成。

| 项 | 值 |
| --- | --- |
| 在线地址 | <https://guochaodongg.github.io/x-macro-lab/> |
| GitHub 仓库（主） | <https://github.com/guochaodongg/x-macro-lab> |
| 本地目录名 | `x-macro-lab` |
| 旧地址（改名后的站点） | <https://guochaodongg.github.io/edid-x-lab/> —— GitHub **只会重定向 Git / 仓库页访问，不会重定向 Pages 站点路径**，所以另外建了一个同名仓库放跳转页，打开即自动跳到新地址 |

> 项目名、仓库名与本地目录名统一为 **x-macro-lab**（页面品牌名写作 **X-MACRO-LAB**）；本文所有命令示例都以目录名 `x-macro-lab` 为准。
> Gitee 上的国内镜像仓库建在 [gitee.com/guochaodong_admin](https://gitee.com/guochaodong_admin)，如需与 GitHub 侧一致，请在 Gitee 后台把仓库改名为 `x-macro-lab`（**Gitee Pages 已停服**，与部署无关）。

---

## 1. 功能清单

顶部导航按 **8 个分组**组织（**EDID** / **PQ** / **DDC/CI** / **串口调试** / **Timing** / **Technology Blog** / **成长** / **关于**），点分组标题展开下拉菜单；每个页面也支持深链直达，例如 `index.html?tab=mccs`、`index.html?tab=cie`、`index.html?tab=blog`、`index.html?tab=blog&post=dsc`（长文专栏可直指某一篇）、`index.html?tab=blog&post=display-compilation`（技术汇编篇）、`index.html?tab=blog&post=edp`（eDP v1.5a 篇）、`index.html?tab=adult`、`index.html?tab=adult&post=career-30`（成长专栏可直指某一篇）。

| 分组 | 页面 | 能力 |
| --- | --- | --- |
| **EDID** | **解析** | 基础块全字段（厂商 PNP、产品、序列号、制造日期、数字/模拟输入、屏幕尺寸、Gamma、DPMS、sRGB、色度坐标 + CIE 1931 色度图）、既定时序、标准时序、4 个描述符（DTD / 0xFC 名称 / 0xFF 序列号 / 0xFE 文本 / 0xFD 范围限制 / 0x10 空）、CEA-861 全部数据块、DisplayID 分节、VTB、块映射表；带字段提示的分块十六进制查看器 |
|  | **生成** | 可视化表单组包：厂商/产品/序列号、日期与版本、数字（位深/接口/颜色编码）或模拟（电平/同步方式）输入、DPMS 与特性位、色度坐标（一键 sRGB / D65）、17 项既定时序、最多 8 组标准时序、4 个可切换类型的描述符槽位、可增删的 CEA / DisplayID / VTB / 块映射扩展块；校验和自动计算，实时十六进制预览 + 自校验结果 |
|  | **校验** | 结构、固定头、块长度、逐块校验和、扩展块数量一致性、日期范围、色度合法性与 sRGB 一致性、时序自洽、描述符格式（文本终止符、范围限制填充、CVT 参数）、CEA/VSDB/HDR/色度块一致性；按**错误 / 警告 / 提示**三级报告 |
|  | **学习 EDID** | 8 节速成课：EDID 是什么、基础块字节地图、四种描述符、18 字节 DTD 逐字节解释、CEA-861 与 DisplayID、CVT/GTF 原理、常见坑、参考资料 |
|  | **工具箱** | 面向「拿到一份 EDID 要逐字节排查」场景的**字节网格编辑器**：按 EDID 结构分区着色（基础块 10 区 + CTA / DisplayID 扩展块分区），点击定位到字段、方向键导航、**直接键入十六进制改写字节**（先高半字节后低半字节）、Backspace 置零，**每次改动后所有块的校验和自动重算**；配套**字段说明**（位域逐项解释）、**概要**、**五步新建向导**（接口 / 厂商 / 显示参数 / 时序 / CEA，时序用 CVT 算法算，与 Timing 页同源）、**8 个预置模板**，以及 BIN / Intel HEX / DAT / TXT 四种导出格式；对公开工具 INFINIDISPLY EDID Toolkit 的功能规格做独立实现并修正其若干与规范不符的字节拼装 |
|  | **字段详解** | 逐字段拆解 EDID 的**功能 / 如何设置（字节偏移 + 位域）/ 设置后系统实现的功能 / 要求硬件支持什么**四个维度：覆盖 128 字节基础块（固定头、厂商 PNP、产品、序列号、制造日期、版本、扩展块数、校验和、视频输入、屏幕尺寸、Gamma、特性位、色度坐标、既定与标准时序、DTD、0xFC/0xFF/0xFD 描述符）、CTA-861 扩展（头部全局能力、视频 / 音频 / 扬声器 / 视频能力 / 色度 / YCbCr420 数据块）、HDMI 数据块（HDMI VSDB 深彩与 TMDS、HDR 静态元数据、AMD FreeSync）与 HDMI 2.1 HF-VSDB（SCDC / FRL / ALLM / VRR / FVA / DSC），以及 DisplayID 扩展头与数据类型块；可按「基础块 / CTA-861 / HDMI 数据块 / DisplayID」筛选，带粘性目录与卡片展开/收起，纯数据驱动（`EDIDFieldsData`）与渲染层（`EDIDFieldsUI`）分离 |
| **PQ** | **伽马验证** | 读取 CA410 色温仪测量数据与灰阶占比表（.xlsx 或 .csv，浏览器本地解析，自研 ZIP / OOXML 与 CSV 读取器），按所选 Gamma 曲线（GammaBT1886 / 1.8 / 2.0 / 2.2 / 2.4 / 2.6）的占比映射生成参考曲线（峰值亮度 × 灰阶占比）、白点一致性（Wx / Wy）图表，并计算平均 Gamma（对数回归；Avg γ 旁可输入 Gamma 误差阈值，默认 ±0.05，超出阈值标红、误差以内标绿）；可导出 PNG。**内置 6 组实测数据集**（`data/` 内，默认载入 BT1886），切换曲线即自动重绘对应图表，也支持上传自己的 .xlsx / .csv |
|  | **色彩空间** | CIE 1931 / CIE 1976 色彩空间分析与转换（对标 CIE Color Space Analyzer，纯前端）：**XYZ / xyY / CCT / 设备 RGB 与 HEX / Lab / Luv（含 LCH）六组坐标互为输入输出**，改任一组其余五组即时算出；六种参考白点（A / C / D50 / D55 / D65 / E）、六种 RGB 空间（sRGB / AdobeRGB / Display P3 / Rec.709 / Rec.2020 / ProPhoto）、四套色度适应模型（Bradford / Von Kries / XYZ Scaling / 不换算）可自由组合，含传递函数解码 / 编码与矩阵推导。**色度图可在 CIE 1931 xy 与 CIE 1976 u′v′（均匀色度标尺，横纵严格等比）之间切换**，同一份色度数据两种投影，均可**点击 / 拖动取点**（内联 SVG，无外部资源）：背景是该色度下 sRGB 能达到的最饱和亮度（6px 网格 + 光谱轨迹裁剪），叠加当前 RGB 空间色域三角形、黑体轨迹与波长刻度；光谱轨迹用 Catmull-Rom 样条细分成密折线，边缘平滑；越出色域给出提示，并同时算出 **McCamy 色温与 Duv**、设备 RGB 值与 HEX 色样 |
| **DDC/CI** | **DDC/CI 控制** | 像 MCCS 工具那样直接读写显示器 VCP 特性：连接本地桥接后列出物理显示器、读/写任意 VCP 码（亮度 / 对比度 / 输入源 / 电源模式…）、扫描常用码、读取并解析显示器 capabilities 字符串；离线也有**报文构建器**（逐字节字段解释 + 校验和核对 + 等价 `ddcutil` / `i2ctransfer` / PowerShell / curl 命令）和 **182 条 VCP 码参考表**（中英文名、类型 C/NC/CNC/T、读写权限、分组、枚举值含义） |
| **串口调试** | **串口调试** | 两种**可识别的界面模式**：**普通模式**（发送区 + 接收区，接收视图可选 文本 / HEX / HEXDUMP，带时间戳与收发记录）与**终端模式**（提示符 + 命令行 + 闪烁光标，按真实终端语义解释 CR/LF/BS/TAB）。**切到本页即自动枚举已连接的 COM 口**（含友好名与 VID/PID，并自动选回上次用过的口）；波特率 300–2000000、5–8 数据位、五种校验、1 / 1.5 / 2 位停止位、三种流控、DTR/RTS、编码、行结尾、定时发送、常用指令预设（AT / SCPI / 控制字符）；普通模式会**嗅探内容**（命中 ANSI 转义、裸 CR、BEL、BS、FF 即提示切到终端模式）。两种传输方式：**本地桥接**（列全部 COM 口，`file://` 可用）与 **Web Serial**（零安装，仅 https/localhost） |
| **Timing** | **时序计算** | VESA **CVT 1.1**（标准消隐）与 **CVT 1.2**（RB / RBv2 / RBv3）、**GTF 1.1**（含隔行与缩边）；输出完整参数表、消隐结构图、X11 `Modeline`、`xrandr --newmode` / `--addmode`，以及可直接写进 DTD 的 18 字节 |
|  | **时序对比** | 多标准时序对比计算器（对标 Tom Verbeure 的 Video Timings Calculator）：一次计算 CVT / CVT-RB / CVT-RBv2 / CEA-861 / DMT / 自定义六种时序，并核算 DP / HDMI / DVI / SDI / RFC4175 各接口带宽余量 |
| **Technology Blog** | **技术长文** | 长文专栏页：左侧**分章目录**（滚动自动高亮当前节并只展开所在章）+ 右侧正文 + 顶部阅读进度条；多篇文章时顶部出现**文章切换条**，术语表与来源说明**按篇切换**。首篇《显示器进阶技术全解》是 TFTCentral 显示器进阶技术专题（`tftcentral.co.uk/advanced`）的**完整中文翻译与结构化重排**：4 章 41 节，覆盖过驱 RTC（FFD / 双重过驱 / 过冲与光晕 / G2G 口径 / 六家厂商命名）、运动与响应增强（BFI / 扫描背光 / ASPD / MPA / MP Mode / MEMC 插帧 / 真 120 Hz）、面板涂层（X-Black / CrystalBrite / 保护玻璃 / OptiClear）、画面增强与预设（Senseye / 三星 Magic 系列 / eColor / f-Engine / 环境光 / 均匀性校正 / 动态对比度），附 **5 张内联 SVG 原理图**与 **19 条中英术语对照表**。第二篇《显示流压缩（DSC）解析》整理自 VESA DSC 标准 v1.2a：12 章 54 节，从「为什么要压缩」讲到色彩变换、三种预测（MMAP / BP / MPP）、索引色历史（ICH）、熵编码（DSU-VLC）、速率控制（RC）、切片复用与 PPS，附 **9 张内联 SVG 原理图**与 **25 条术语对照表**。第三篇《HDMI 2.1 规范解析》整理自 HDMI Specification 2.1：13 章 42 节，从连接器与 Category 3 线缆、TMDS 与 FRL 双传输模式、链路训练、RS(255,251) 纠错与 16b18b 编码，讲到 4:2:0 与 BT.2020、VRR / FVA、压缩视频传输、eARC、E-EDID / SCDC / ALLM 与 CEC 2.0，附 **9 张内联 SVG 原理图**与 **32 条术语对照表**。第四篇《DisplayPort 2.1 规范解析》整理自 VESA DisplayPort Standard 2.1：13 章 39 节，从端到端系统（Main-Link / AUX / HPD）与分层架构、8b/10b 与 128b/132b 两种信道编码、RS(198,194) 前向纠错、链路训练与 LTTPR，讲到 SST/MST 多流、DPCD、UHBR 带宽预算与 DSC 强制、Adaptive-Sync 与 Panel Replay、DP over USB4 隧道化，附 **9 张内联 SVG 原理图**与 **34 条术语对照表**。第五篇《显示器先进技术汇编（2026）》是一份面向测试设备研发工程师的**学习性产业与技术汇编**（非任何规范的官方译文，也不转载规范原文图表）：把 OLED（Tandem / QD-OLED / 印刷 OLED / ViP）、LCD 的 Oxide 背板与四基色、Micro LED 量产元年、AR/VR 微显示与光波导、柔性/车载/电子纸/裸眼 3D、显示接口（DP 2.1b / HDMI 2.2 / USB4 v2）与测试标准（IEC 62341 / VESA 认证 / DeMura 量检测）按「技术原理 + 2026 产业状态 + 测试标准 + 学习路径」组织成速查，附 **8 张内联 SVG 示意图**与 **31 条术语对照表**。第六篇《Adaptive-Sync CTS 认证测试规范（r1.1）》整理自 VESA Adaptive-Sync Display CTS Revision 1.1（2023-05-19，89 页）：12 章 42 节，从 MediaSync / AdaptiveSync 两个认证等级的定位差异、测试环境（温度 / 预热 / 仪器 / 软件 / 源设备）、OSD 标注强制项、认证与 HDR-1000+ 测试顺序，讲到刷新率 / 闪烁、灰阶响应 G2G 与过冲 / 欠冲（Delta-PQ 容差网格）、视频丢帧、视频抖动（双图差分的 ±0.5 ms 判据）、HDR 模式这几类核心测试的判据与方法，附 **8 张内联 SVG 示意图**与 **34 条术语对照表**。第七篇《嵌入式 DisplayPort（eDP）v1.5a 解析》整理自 VESA Embedded DisplayPort Standard v1.5a：13 章 44 节，从 eDP 与 DP 的差异总表、实时帧模式与分段面板的 MSO 多 SST 操作、HBR3 及自定义链路速率的电气规范、ALPM（AUX 唤醒 / AUX-less 与 LFPS·ACDS 低功耗状态）、PSR1/PSR2 远程帧缓冲与选择性更新、AUX_FRAME_SYNC 帧同步、Adaptive-Sync（FAVT/AVT）、Panel Replay 面板重放、ARP 自适应刷新、DSC 与 FEC 在 eDP 下的特殊用法、AUX 背光与分区调光、多点触控与显示电源时序，附 **8 张内联 SVG 示意图**与 **39 条术语对照表**。第八篇《显卡接口能力矩阵与 EDID 调试参考》是一份面向测试设备研发工程师的**源端能力与 EDID 声明交叉验证速查**：7 章 30 节，从「HDMI 2.1」标签不携带带宽信息与 FRL 六档阶梯、Intel 核显仅 TMDS 的指纹、DSC 在 HDMI 与 DP 上是两套独立能力，讲到市面主流显卡（NVIDIA / Intel / AMD / 移动版 / 专业工作站卡）的接口能力总表、QHD 各刷新率在 DP 1.4 HBR3 与 HDMI FRL3/FRL4/FRL6 上的带宽余量对照与三个临界值（26.57 Gbps / +6.6% / +0.4%）、EDID 中真正决定成败的五个位置（HF-VSDB 的 `Max_FRL_Rate` 与 `SCDC_Present`、byte 11/12 的五个 DSC 位、基础块 byte 20 的位深与接口类型、CTA Video Capability Descriptor、Display Range Limits 的 `Max Pixel Clock`、DPCD 0x060 与校验和）、按能力等级划分的 G1–G8 测试矩阵与 G6 黄金实验、现象到责任方的判定流程；第 7 章另补充一份**逐型号视频输出接口速查**（445 条记录 / 19 个品牌，笔记本 235 款、台式机显卡 177 条、核显与主板 33 条）：怎么读标称与推算、台式机显卡七个关键发现、选型测试十条通用规则、笔记本四个陷阱、档位分布统计与置信度边界，并在正文下方挂一张**可筛选 / 搜索 / 排序 / 展开 / 导出 CSV 的交互速查表**（全部运算在浏览器本地，零网络请求，仅在该篇显示），附 **5 张内联 SVG 示意图**与 **40 条术语对照表**。第九篇《显示控制器固件架构设计》是一份**通用化去标识重写**的嵌入式显示固件架构笔记：明确不引用、不转载任何厂商内部资料，不涉及具体芯片型号、源码路径、函数名、寄存器与存储地址；6 章 25 节，从非分层耦合网与单向依赖契约、按功能域切模块与对外公开区边界、全局状态所有权，讲到层前缀＋模块缩写＋功能描述＋动作的四段命名法与迁移规则、分布式构建与产品／板级／编译选项三层配置、物理端口与逻辑索引的映射表、自底向上的初始化时序与就绪标记、主循环与中断职责、版本横幅、调试命令分级、硬件与软件 I²C 取舍、显示数据通道缓冲一致性，以及按擦除块对齐的镜像／校准／密钥／共享资源分区方法，附 **7 张内联 SVG 示意图**与 **43 条术语对照表**；`test-blog.js` 与 `test-app-dom.js` 里另有去标识化断言，防止后续加内容时把专有名词抄回来 |
| **成长** | **成年人基本功** | 整理自小红书 @空山素衣 视频《25岁到30岁做到这些，你将领先同龄人十年》（5:49）的结构化学习笔记：开篇 + **8 个正章**（处理大额消费 / 理解合同 / 搞懂自己的钱 / 处理突发情况 / 法律职场常识 / 经营身体 / 处理关系 / 了解自己）+ 结语，每章带视频时间点对照；左侧分章目录（滚动自动高亮）+ 阅读进度条，侧栏还有 **8 项基本功自查清单**，勾选状态存 `localStorage`，刷新不丢 |
| **关于** | — | 项目介绍、部署说明、开发说明、清除草稿 |

附加能力：拖放 `.bin` / `.hex` / `.txt` / `.dat` / `.edid` 文件、粘贴任意十六进制文本（空格/换行/逗号/`0x` 前缀自动忽略）、`.bin/.hex` 导出、复制到剪贴板、打印 / 存 PDF、深色/浅色主题、自动保存草稿到 `localStorage`、**解析结果一键送进生成器**。

---

## 2. 目录结构

```
x-macro-lab/
├── index.html              # 页面骨架 + 内联 SVG 图标 + 分组导航 + 各页面内容
├── css/
│   └── styles.css          # 设计系统（浅色/深色变量、组件、打印样式）
├── data/                   # 内置伽马测量数据（原始 .xlsx，可下载）
│   ├── GammaBT1886.xlsx    # CA410 测量数据（A=Input Level, G=Luminance, E=Wx, F=Wy）
│   ├── Gamma1_8.xlsx  …  Gamma2_6.xlsx
│   └── Gamma_Gray_0_255_Duty.xlsx   # 灰阶占比表（B~G 列 = 6 条曲线的占比）
├── js/
│   ├── edid-core.js        # 常量表 + 工具（校验和、色度、厂商码、VIC 表…）
│   ├── timing.js           # CVT / GTF 计算、Modeline、xrandr
│   ├── vtc-data.js         # DMT(88) 与 CEA-861 VIC(154) 标准时序数据表
│   ├── video-timings.js    # 多标准时序计算：CVT/RB、DMT/VIC 查表、带宽核算
│   ├── edid-decoder.js     # 字节流 → 结构化对象
│   ├── edid-encoder.js     # 模型 → 字节流（含 7 套预设）
│   ├── edid-validator.js   # 结构 / 语义校验，分级报告
│   ├── edid-report.js      # 结构化对象 → HTML 片段（纯字符串，无 DOM 依赖）
│   ├── edid-toolkit.js     # 工具箱逻辑层：字节分区表、EDID 拼装、模板库、导出格式（纯逻辑，无 DOM）
│   ├── edid-toolkit-ui.js  # 工具箱界面层：字节网格编辑器、字段说明、新建向导、模板库 UI
│   ├── edid-fields-data.js # 字段详解数据层：基础块 / CTA-861 / DisplayID / HDMI 数据块逐字段四维度内容（纯数据）
│   ├── edid-fields-ui.js   # 字段详解渲染层：英雄区、分组筛选、粘性目录、字段卡片与展开/收起（数据驱动）
│   ├── zip-lite.js         # 纯 JS ZIP 读取（stored + deflate 解压，自研 inflate）
│   ├── xlsx-lite.js        # 纯 JS .xlsx（OOXML）解析：工作表 / sharedStrings / 单元格
│   ├── csv-lite.js         # 纯 JS .csv 解析：引号转义、分隔符探测、UTF-8/UTF-16/GB18030 解码
│   ├── gamma.js            # 伽马验证逻辑（数据组装、平均 Gamma、SVG 折线图，无 DOM 依赖）
│   ├── gamma-data.js       # 内置数据集（由 _ref/gen-gamma-data.js 从 data/*.xlsx 生成）
│   ├── mccs-data.js        # MCCS VCP 码表（182 条）+ DDC/CI 操作码表，纯数据
│   ├── mccs.js             # DDC/CI 协议逻辑：报文构建、应答解析、能力字符串解析、命令导出（无 DOM 依赖）
│   ├── serial-data.js      # 串口调试的纯数据表（波特率 / 校验 / 停止位 / 流控 / 编码 / 视图 / 指令预设）
│   ├── serial.js           # 串口协议逻辑：编解码、HEX 视图、终端缓冲、内容嗅探、两种传输适配器（无 DOM 依赖）
│   ├── blog-data.js        # 技术博客文章数据（章节/小节/段落块/内联 SVG 示意图/术语表，纯数据）
│   ├── dsc-data.js         # DSC 技术解析长文数据（追加进 BLOGData.posts，含 9 张内联 SVG 原理图，纯数据）
│   ├── hdmi-data.js        # HDMI 2.1 规范解析长文数据（追加进 BLOGData.posts，含 9 张内联 SVG 原理图，纯数据）
│   ├── dp-data.js          # DisplayPort 2.1 规范解析长文数据（追加进 BLOGData.posts，含 9 张内联 SVG 原理图，纯数据）
│   ├── display-tech-compilation-data.js  # 《显示器先进技术汇编（2026）》长文数据（追加进 BLOGData.posts，含 8 张内联 SVG 示意图，纯数据）
│   ├── adaptive-sync-cts-data.js  # 《Adaptive-Sync CTS 认证测试规范（r1.1）》长文数据（追加进 BLOGData.posts，含 8 张内联 SVG 示意图，纯数据）
│   ├── edp-data.js          # 《嵌入式 DisplayPort（eDP）v1.5a 解析》长文数据（追加进 BLOGData.posts，含 8 张内联 SVG 示意图，纯数据）
│   ├── gpu-matrix-data.js    # 《显卡接口能力矩阵与 EDID 调试参考》长文数据（追加进 BLOGData.posts，含 5 张内联 SVG 示意图，纯数据）
│   ├── gpu-matrix-models-data.js  # 第八篇附带的逐型号速查表数据：445 条记录 + 档位/置信度映射（纯数据）
│   ├── gpu-matrix-models-ui.js    # 第八篇附带的速查表界面：本地筛选、排序、行展开、CSV 导出（纯 DOM 接线）
│   ├── fw-architecture-data.js # 《显示控制器固件架构设计》长文数据（去标识化通用整理，追加进 BLOGData.posts，含 7 张内联 SVG 示意图，纯数据）
│   ├── blog.js             # 技术博客渲染层：行内标记、目录、正文、术语表、文章切换条 → HTML 字符串（无 DOM 依赖）
│   ├── adult-data.js       # 成长专栏数据（多篇文章，每篇与 blog post 同构，纯数据）
│   ├── adult.js            # 成长页渲染适配层：复用 BLOG 渲染器 + 每篇自查/行动清单 + 文章切换条（无 DOM 依赖）
│   ├── cie-data.js         # 色彩空间纯数据（参考白点 / RGB 空间基色与白点 / 色度适应矩阵 / 光谱轨迹 / 色度图配色）
│   ├── cie.js              # CIE 1931 色彩空间逻辑：矩阵与色度适应、六组坐标互转、色度图几何与取点、色温/Duv（无 DOM 依赖）
│   └── app.js              # 界面接线：标签页、表单、草稿、导出
├── tools/                  # 本地桥接（非页面依赖，用到时才需要）
│   ├── ddc-windows.ps1     # DDC/CI 后端：dxva2.dll（P/Invoke），支持一次性与常驻两种模式
│   ├── serial-windows.ps1  # 串口后端：System.IO.Ports，枚举 COM 口（WMI 补友好名 / VID / PID）+ 环形接收缓冲
│   └── ddc-bridge.js       # 零依赖 Node HTTP 桥接：静态站点 + /api/*，DDC 与串口各自独立串行化
└── README.md
```

脚本按 `core → timing → vtc-data → video-timings → decoder → encoder → validator → report → zip-lite → xlsx-lite → csv-lite → gamma → gamma-data → mccs-data → mccs → serial-data → serial → blog-data → dsc-data → hdmi-data → dp-data → display-tech-compilation-data → adaptive-sync-cts-data → edp-data → gpu-matrix-data → fw-architecture-data → gpu-matrix-models-data → gpu-matrix-models-ui → blog → adult-data → adult → cie-data → cie → app` 的顺序加载，**顺序不能改**（都是普通 `<script>`，不是 ES module）。
`dsc-data.js` / `hdmi-data.js` / `dp-data.js` / `display-tech-compilation-data.js` / `adaptive-sync-cts-data.js` / `edp-data.js` / `gpu-matrix-data.js` / `fw-architecture-data.js` 依赖 `blog-data.js` 先执行（它们把自己的那篇 `post` 追加进 `BLOGData.posts`），而 `blog.js` 只在渲染时才去读 `BLOGData`，所以它排在这些数据之后最稳妥。
`gpu-matrix-models-data.js` / `gpu-matrix-models-ui.js` 是第八篇的**附带组件**，不往 `BLOGData.posts` 追加文章：
前者只挂 `window.GPUMatrixModels` 纯数据，后者只挂 `window.GPUMatrixModelsUI`（`init` 才碰 DOM），
由 `app.js` 在切到第八篇时调用一次 `init` 并在其它文章用 `hidden` 收起，因此放在 `blog.js` 之前即可。

> `data/*.xlsx` 是原始测量文件，页面不会去 fetch 它们（`file://` 下会被 CORS 拦），
> 而是用 `js/gamma-data.js` 里的预提取数组，因此双击 `index.html` 也能直接看到内置图表；
> 原始文件放在 `data/` 供下载与再次上传验证。改了 `data/` 下的表格后重新执行
> `node _ref/gen-gamma-data.js` 即可刷新内置数据。

---

## 3. 部署状态与更新流程（GitHub Pages）

### 3.1 当前部署信息

| 项 | 值 |
| --- | --- |
| 在线地址 | <https://guochaodongg.github.io/x-macro-lab/> |
| 仓库 | <https://github.com/guochaodongg/x-macro-lab>（公开） |
| 分支 | `master` |
| Pages 源 | `/`（根目录） |
| HTTPS | 已强制 |

站点文件就在仓库**根目录**（`index.html` + `css/` + `js/`），所以访问路径最短、没有多余的一层目录。

### 3.2 日常更新

```bash
cd x-macro-lab
git add -A
git commit -m "描述这次改了什么"
git push
```

GitHub Pages 会在推送后**自动重新构建**（约 30–90 秒），不需要手动点任何按钮 —— 这一点比 Gitee Pages 省事得多。

### 3.3 从零部署到别的仓库（换账号或换名字时）

```bash
cd x-macro-lab
git init -b master
git add .
git commit -m "X-MACRO-LAB: EDID toolkit"
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin master
```

然后在仓库 **Settings → Pages** 里把 **Source** 设为 `Deploy from a branch`，**Branch** 选 `master` + `/(root)`，保存即可。

### 3.4 几点提醒

- 本项目全部用**相对路径**引用资源，所以放在子目录（如 `/edidcraft/`）里也能正常工作。
- 仓库里加一个空的 `.nojekyll` 文件可以跳过 Jekyll 处理（本项目的资源目录不以 `_` 开头，其实不加也没问题）。
- 想绑定自定义域名：同一页面的 **Custom domain** 填域名，然后在域名解析里加一条 `CNAME` 记录指向 `<用户名>.github.io`。
- 更新内容只需 `git push`，Pages 会自动重新构建。

### 3.5 仓库改名 / 迁移时，旧地址怎么办

本项目从 `edid-x-lab` 改名为 `x-macro-lab` 时的实测结论：

1. **改名本身**：`PATCH https://api.github.com/repos/<owner>/<repo>` 带上 `{"name":"新名"}` 即可（等价于网页端 Settings → Repository name）。Pages 的源分支与目录**保持不变**，改名后会立刻自动重建，新地址 `<owner>.github.io/<新名>/` 几分钟内可用。
2. **Git 侧无痛**：旧仓库地址会被 GitHub 重定向，但**本地 `origin` 建议显式改掉**，免得以后出错：
   ```bash
   git remote set-url origin https://github.com/<owner>/<新名>.git
   ```
3. **⚠️ Pages 站点路径不会重定向**：`<owner>.github.io/<旧名>/` 改名后直接 **404**。要让旧链接继续可用，得**另建一个同名仓库**放一个极小的跳转页（`<meta http-equiv="refresh">` + `location.replace`，零依赖），再给它开启 Pages。本项目的旧地址就是这么保活的：
   ```bash
   node _ref/_redirect-repo.js <owner> <旧仓库名> <新站点地址>
   # 例：node _ref/_redirect-repo.js guochaodongg edid-x-lab https://guochaodongg.github.io/x-macro-lab/
   ```
   这个脚本会：建仓库（已存在则复用）→ 在临时目录里造一个最小提交推上去（**不碰主仓库历史**）→ 开启 Pages → 轮询到 `built`。
4. 旧仓库里那份跳转页**不包含本工具的任何代码**，工具本体只在新仓库；如果哪天想彻底放弃旧地址，直接删掉那个仓库即可。

---

## 4. 为什么没有部署到 Gitee Pages

**Gitee Pages 已经停服，无法再使用**，所以本项目最终落在 GitHub Pages。这不是配置问题：

- Gitee 官方没有发公告，但用户咨询客服得到的答复是：**Gitee Pages 功能已经下线、无法再使用**，建议迁移到 GitHub 等平台。
- 实测 `/pages` 路由在**任何**仓库上都返回 404；`*.gitee.io` 域名下**所有**站点都是 404（包括此前正常运行、别人文档里还写着"可直接免费托管"的第三方站点）。
- 仓库页的「服务」菜单里已经没有 Pages 入口了。

> 网上仍有文章说"Gitee Pages 并未下线"，其中不少是 AI 生成的内容农场 —— 有的甚至描述"Settings → Pages 页面"和 `.gitee/pages.yml` 配置，那是 GitHub 的形态，Gitee 从来没有这两个东西。实测结果和客服答复才是准的。

如果你想把 Gitee 仓库留作国内镜像，它仍然有效：<https://gitee.com/guochaodong_admin>（Gitee 侧仓库名可能仍是 `edid-x-lab`，与本项目的 GitHub 仓库名无关，**Gitee Pages 已停服、纯做代码镜像**），
推送时把 Gitee 配成一个名为 `gitee` 的远程即可：`git remote add gitee <你的 Gitee 仓库地址>`，之后 `git push gitee master`。

---

## 5. 部署到其他静态托管

因为是纯静态文件，以下平台都可以直接用（构建命令留空、输出目录填 `x-macro-lab` 或 `.`）：

- **Cloudflare Pages** / **Netlify** / **Vercel** — 拖拽文件夹即可
- **对象存储** — 阿里云 OSS、腾讯云 COS、七牛等，开启静态网站托管后上传整个目录
- **自建 nginx** — 把目录扔进站点根目录即可，无需任何 rewrite 规则

---

## 6. 本地桥接（DDC/CI 与串口共用）

**浏览器无法直接访问 I²C/DDC 总线，也无法枚举 COM 口**——没有任何 Web API 能发 DDC/CI 报文，
Web Serial 又只能列出「已授权过」的串口。所以「DDC/CI 控制」与「串口调试」两页采用
「静态页面 + 本地桥接程序」的结构：桥接程序跑在本机、用系统 API 操作显示器与串口，页面通过
`http://127.0.0.1:8760` 访问它。

一个桥接进程同时提供两套后端，各自独立排队（DDC 超时不会拖垮你的串口连接）：

```
node ddc-bridge.js
├── DDC/CI  → tools/ddc-windows.ps1   （dxva2.dll，操作显示器）
└── Serial  → tools/serial-windows.ps1 （System.IO.Ports，操作 COM 口）
```

### 6.1 启动桥接

Windows（用 dxva2.dll + System.IO.Ports，无需装任何依赖）：

```bash
cd x-macro-lab/tools
node ddc-bridge.js                 # 默认 127.0.0.1:8760，静态根目录指向上一级
# 浏览器打开 http://127.0.0.1:8760/?tab=mccs
# 串口调试页：  http://127.0.0.1:8760/?tab=serial
```

启动时会把两个页面的地址和后端可用情况一起打印出来：

```
  X-MACRO-LAB bridge is running (DDC/CI + serial).
  ------------------------------------------------------------------
  DDC/CI page:         http://127.0.0.1:8760/?tab=mccs
  Serial page:         http://127.0.0.1:8760/?tab=serial
  API base:            http://127.0.0.1:8760/api
  DDC backend:         dxva2   (platform: win32)
  Serial backend:      windows (System.IO.Ports)
  Static root:         D:\...\x-macro-lab
  ------------------------------------------------------------------
```

`Serial backend: none` 表示没有找到同目录的 `serial-windows.ps1`（或不是 Windows）——
串口调试页仍可用，但只能走 Web Serial。

> `?tab=` 是通用深链：任意页面都能直接打开，例如 `?tab=timing`、`?tab=vtc`、`?tab=gamma`。
> 页面本身记不住这些参数（点导航会走本地草稿），但它会在首屏按参数落在对应页面并高亮所属分组。

Linux / macOS（依赖 `ddcutil`，桥接会自动识别后端）：

```bash
sudo apt install ddcutil           # macOS: brew install ddcutil
cd x-macro-lab/tools && node ddc-bridge.js
```

也可以不用桥接，直接命令行操作单个显示器：

```bash
powershell -ExecutionPolicy Bypass -File ddc-windows.ps1 -Action list
powershell -ExecutionPolicy Bypass -File ddc-windows.ps1 -Monitor 0 -Action get -Code 0x10
powershell -ExecutionPolicy Bypass -File ddc-windows.ps1 -Monitor 0 -Action set -Code 0x12 -Value 75
powershell -ExecutionPolicy Bypass -File ddc-windows.ps1 -Action serve   # 常驻模式，stdin/stdout 逐行 JSON
```

串口后端同样可以脱离桥接单独用（`-Action` 取 `ports|open|close|write|read|status|selftest|serve`，stdout 是 JSON）：

```bash
powershell -ExecutionPolicy Bypass -File serial-windows.ps1 -Action ports
powershell -ExecutionPolicy Bypass -File serial-windows.ps1 -Action open -Port COM15 -Baud 115200
powershell -ExecutionPolicy Bypass -File serial-windows.ps1 -Action write -Hex "41 54 0D 0A"
powershell -ExecutionPolicy Bypass -File serial-windows.ps1 -Action read -Since -1   # -1 = 取缓冲尾部
powershell -ExecutionPolicy Bypass -File serial-windows.ps1 -Action status
powershell -ExecutionPolicy Bypass -File serial-windows.ps1 -Action selftest        # 无需硬件
```

> `selftest` 是为了**没有串口设备也能验证链路**（枚举 → 打开 → 收 → 读）而留的：它把
> `00 01 02 … FF` 循环灌 5000 字节进接收环形缓冲，页面刷新轮询就能把这段数据拉走。
> 校验和、编码、CR 语义这些纯逻辑另有 `_ref/test-serial.js` 覆盖，不需要接硬件。

### 6.2 桥接接口

| 接口 | 说明 |
| --- | --- |
| `GET /api/ping` | 健康检查 + 当前后端（`dxva2` / `ddcutil`） |
| `GET /api/monitors` | 列出物理显示器（含 `\\.\DISPLAYn` 与描述） |
| `GET /api/vcp?monitor=0&code=0x10` | 读 VCP：返回 `current` / `max` / `vcpType` |
| `POST /api/vcp` | 写 VCP：body `{"monitor":0,"code":16,"value":70}` |
| `GET /api/scan?monitor=0` | 扫描常用 VCP 码，返回每个码是否支持及当前值 |
| `GET /api/capabilities?monitor=0` | 读取能力字符串（原样 ASCII） |
| `POST /api/save` | 保存当前设置到显示器 NVRAM（`SaveCurrentMonitorSettings` / `ddcutil scs`） |
| `GET /api/raw` | 恒返回 501：dxva2 只提供 VCP 与能力字符串接口，**不接受任意字节流** |

串口相关（同一个进程、另一套后端）：

| 接口 | 说明 |
| --- | --- |
| `GET /api/serial/ports` | 列出本机全部 COM 口（`port` / `name` 友好名 / `vid` / `pid` / `inUse`） |
| `POST /api/serial/open` | body `{"port":"COM15","baud":115200,"dataBits":8,"parity":"none","stopBits":1,"flow":"none","dtr":true,"rts":true}` |
| `POST /api/serial/close` | 关闭当前串口 |
| `POST /api/serial/write` | body `{"hex":"41 54 0D 0A","n":4}`（`n` 供对账，以 `hex` 为准） |
| `GET /api/serial/read?since=N` | 取**自绝对计数 N 之后**收到的字节：`{ok,n,next,total,rx}`；`since=-1` 取缓冲尾部 |
| `GET /api/serial/status` | 当前端口 / 参数 / 收发字节数 / 最近错误 |

`since` 是**绝对累计计数**（不是缓冲区下标），所以页面只要记住 `next` 就能无缝续读，
环形缓冲被覆盖也不会错位。接收走 `SerialPort.DataReceived` → 后台线程写环形缓冲，
stdin 由另一条后台线程读入队列，主循环保持单线程，因此 stdout 的 JSON 行不会交错。

桥接把硬件操作串行化（内部维护一个队列 + 常驻的 PowerShell `serve` 子进程），因为 DDC/CI 事务
不能并发——竞态会让显示器返回乱码或直接 NAK。返回的错误码会被翻译成中文提示，例如
`0xC0262589`（`ERROR_GRAPHICS_I2C_ERROR_TRANSMITTING_DATA` 家族）会提示「该 VCP 码不被显示器支持」。

### 6.3 报文格式与 VCP 码宽度

```
主机 → 显示器： [0x51] [0x80|n] [opcode] [data…] [chk]        chk = 0x6E ⊕ 前面所有字节
显示器 → 主机： [0x6E] [0x80|n] [opcode] [data…] [chk’]       chk’ 的地址项各实现不同，页面会逐个试算
```

VCP 码字段是**变长**的，长度字节把它算在内，三种报文的换算式不同：

| 报文 | 载荷构成 | 长度字段 |
| --- | --- | --- |
| 读 VCP（0x01） | `opcode` + 码(n) | `0x80\|(1+n)` |
| 写 VCP（0x03） | `opcode` + 码(n) + 数值(2) | `0x80\|(3+n)` |
| VCP 应答（0x02） | `opcode` + 结果码(1) + 码(n) + 类型(1) + 最大值(2) + 当前值(2) | `0x80\|(7+n)` |

n = 1 是**通用形式**，四个独立实现都这么做，页面默认也用它（选「自动」时 ≤0xFF 用 1 字节）：

- Windows `dxva2.dll`：`SetVCPFeature(hMonitor, BYTE bVCPCode, …)`——参数本身就是单字节；
- Linux `ddcutil`（作者给的参考报文）：请求 `6e 51 82 01 10`、应答 `6f 6e 88 02 00 10 …`；
- macOS `ddcctl`：写 `51 84 03 <code> <hi> <lo>`、读 `51 82 01 <code>`；
- `ddcci.py` 等第三方库同样如此。

2 字节（`0x83` / `0x85`）是 DDC/CI 1.1 允许的变体，少数主机用；3 字节只用于 0xE0 以上的厂商
24 位扩展码（如实测某型号的 `0xE2A002`）。**应答解析不看请求，直接从长度字段反推码宽**，所以
无论对方用哪种宽度都能正确解出码值。注意 dxva2 因为参数是单字节，**无法寻址 0xE0–0xFF 之外
的扩展码**，这类码只能配合 `ddcutil` 使用——页面会对这种组合给出告警。

### 6.4 离线可用范围

不用桥接也能用（纯前端逻辑）：**报文构建器**（含逐字节字段解释、校验和核对、等价
`ddcutil` / `i2ctransfer` / PowerShell / curl 命令）与 **182 条 VCP 码参考表**；粘贴一段
capabilities 字符串也能解析出型号、`mccs_ver`、支持的操作码、支持的全部 VCP 码及其枚举值。
只有「读/写/扫描/保存」需要桥接。

### 6.5 写入注意事项

- 写 VCP 只是**临时生效**，显示器断电即丢；要保留得再点一次「保存设置」（写 NVRAM，次数有寿命）。
- `0xD6` 电源模式写 `0x05` 会关掉画面（面板键或重新上电才能恢复），`0x04` 是真关机。
- 部分显示器带 OSD 锁定或 DDC/CI 开关，被关掉时桥集会返回「不支持」，先在 OSD 里打开。

---

## 7. 串口调试（COM 口）

### 7.1 两种模式的区别

页面顶部有一个「普通模式 / 终端模式」分段开关，切换后**整页的布局都换掉**（不是只换一个小控件），
所以一眼能看出当前在哪一种：

| | 普通模式 | 终端模式 |
| --- | --- | --- |
| 布局 | 上半发送区（编码 / 行结尾 / 定时发送 / 预设按钮），下半接收区 | 一整块深色「屏幕」+ 底部命令行，收发混在一起 |
| 接收显示 | 视图可选 **文本 / HEX / HEXDUMP**，可带时间戳、可只显示可见字符 | 按真实终端语义解释控制字符 |
| CR (`0x0D`) | 显示成可见的 `\r`（避免「看着是空行其实有回车」） | 光标回行首，后续字符**覆盖**当前行 |
| 典型用途 | 看协议报文、比对 HEX、抓日志 | 跟设备的命令行 / shell 交互（AT、uboot、Linux console） |

终端模式的核心是 `SERIAL.termFeed()`，它把字节流解释成一块「屏幕」而不是一份日志：

```
设备发出  1 2 3 \r 6 7        屏幕变成 "673"（光标停在列 2，残留的 3 还在）
再发      A T                 屏幕变成 "67AT"（不是追加，是覆盖）
```

这正是 PuTTY / minicom 的行为，也是设备刷新进度条（`Progress: 10%\rProgress: 20%`）
能被正确显示而不是刷出一堆重复行的原因。此外 `LF` 换行、`BS` 删除上一个字符、`TAB` 对齐到
8 列、`BEL` / `FF` 不显示。

**ANSI 颜色会真正渲染出来**（不是把 `[1;32m` 当文本打出来）：终端内部是「带样式的单元格」
模型，`termFeed` 内置一个跨分包安全的转义状态机——

- **SGR（`ESC[…m`）**：前景 30–37 / 90–97、背景 40–47 / 100–107、256 色（`38;5;n`）、
  真彩（`38;2;r;g;b`）、加粗 / 变暗 / 斜体 / 下划线 / 反显及其复位，`0` 全复位；
- **擦除与光标**：`ED(J)` 清屏、`EL(K)` 清行、光标上下左右（`A B C D E F G d`）、
  绝对定位（`H f`，缺行自动补）、保存 / 恢复光标（`ESC 7/8`、`CSI s/u`）；
- **被吞掉**：OSC（窗口标题等，`ESC ] … BEL/ST`）、字符集指示（`ESC ( B` 等）、其它 CSI。

相同样式的相邻字符在渲染时合并成一个 `<span>`（内联 CSS，深色终端底专用调色板），
转义序列被串口分包截断时（`ESC` 在上一帧、参数在这一帧）由 `st.esc` 状态续上。
`SERIAL.termHTML()` 返回已转义可直接 `innerHTML` 的 HTML，`termText()` 仍是纯文本。

**普通模式会自动嗅探**：一段数据里若出现 ANSI 转义序列、**裸 CR**（后面不跟 LF）、`BEL`、
`BS`、`FF`，页面就在接收区上方提示「这段像终端输出，建议切到终端模式」，并给出命中的理由。
识别逻辑是纯函数 `SERIAL.sniffMode(bytes)`，可以单独调用。

### 7.2 切到本页就会列出已连接的 COM 口

进入页面（点击导航或 `?tab=serial` 深链）时会自动枚举一次；「刷新」按钮可手工再来一次。
按传输方式不同，结果差别很大：

| | 本地桥接（推荐） | Web Serial（浏览器直连） |
| --- | --- | --- |
| 能看到的串口 | **本机全部 COM 口** | **只有你授权过的那几个** |
| COM 号 | 有（`COM15`） | **没有**，只给 VID/PID |
| 友好名 | 有（WMI 补 `USB-SERIAL CH340` 这类名字） | 无 |
| 可用页面 | `file://` / `http://127.0.0.1` / https | 仅 https 或 localhost |
| 1.5 位停止位 | 支持 | **不支持**（自动降级为 2 位并告警） |
| mark / space 校验 | 支持 | **不支持**（自动降级为无校验并告警） |
| XON/XOFF 软件流控 | 支持 | **不支持**（自动降级为无流控并告警） |
| 需要装东西 | 需要一个 Node 进程（零 npm 依赖） | 不需要 |

枚举结果里点某个口会显示它的 VID/PID 与友好名；页面还会把**上次用过的口**记在
`localStorage` 里，下次进页面自动选回（先认 `COM` 号，认不出再退而认 VID/PID —— 换 USB 口
导致 COM 号漂移时仍然能对上）。

> 「设备已连接」在本机表现为：Windows 的设备管理器里能看到该 COM 口。桥接用
> `SerialPort.GetPortNames()` 拿**真实存在的串口**，再用 WMI `Win32_PnPEntity` 补上友好名与
> VID/PID；虚拟串口（蓝牙、USB 转串口的空槽位）也会列出来，打开失败时才报错。

### 7.3 离线 / 没有硬件时能验证什么

- 打开 `index.html?tab=serial`（或线上页面）→ 页面会明确告诉你：桥接没跑、Web Serial 此时
  也不可用（`file://` 下浏览器不给 Web Serial 权限），并把「怎么跑起来」的命令写在提示里。
- 跑起桥接后，即使**手上没有串口设备**也能用 `-Action selftest` 灌一段递增字节，
  验证「页面的轮询 → 显示 → 终端语义」整条链路。
- 所有纯逻辑（编解码、HEXDUMP、终端缓冲、嗅探、端口合并与匹配、两个适配器的成功/失败/断开
  路径）都由 `_ref/test-serial.js` 覆盖，用一个假的 `fetch` / 假 `navigator.serial` 跑，
  不需要任何真实硬件。
- `_ref/_e2e-serial.js` 是**真机端到端**：自己起一个真桥接进程，走完
  `ping → ports → open → write → read → close → reopen → status → monitors`，
  验证静态资源能被正确托管，最后杀掉进程。手上有串口设备时跑一遍最放心
  （没有设备也能跑，会自动跳过 open 之后的部分）。

> **一个踩过的坑，值得记一笔**：`SerialPort.Close()` 会等它自己的事件循环线程退出，而那个
> 线程正在 `DataReceived` 回调里等我们自己那把锁 —— **持锁关闭就是自己等自己**。
> 空闲串口上完全测不出来，只有接上一台**一直在吐数据**的设备才会 100% 卡死
> （桥接侧表现为 15 s 超时后重启助手进程）。修法是：接收环形缓冲与生命周期各用一把锁，
> 并且 `Close()` 一律在锁外调用。`_ref/_e2e-serial.js` 里那条
> 「close succeeds while the device is still streaming」就是它的守卫。

### 7.4 已知限制

- **Web Serial 拿不到 COM 号**，这是 API 本身的限制（只给 `usbVendorId` / `usbProductId`），
  所以想按 COM 号认设备请用本地桥接。
- 浏览器直接开 `file://` 时 **Web Serial 一定不可用**（需要 secure context），只有桥接这条路。
- 页面**不能**收发中继/断线自动重连之外的底层操作：DTR/RTS 在 Web Serial 上依赖平台支持，
  部分系统调用 `setSignals` 会失败（页面会忽略这个失败，不影响收发）。
- 高速率下轮询间隔是 40 ms、单次最多取走系统缓冲里的全部字节；用 2 Mbaud 持续灌数据时
  显示会明显滞后于真实串口（这是浏览器的渲染瓶颈，不是丢数据——环形缓冲有 1 MB）。

---

## 8. 复用引擎（二次开发）

引擎文件都是普通脚本，会挂到 `window` 上，可以脱离界面单独使用：

```html
<script src="js/edid-core.js"></script>
<script src="js/timing.js"></script>
<script src="js/edid-decoder.js"></script>
<script src="js/edid-encoder.js"></script>
<script src="js/edid-validator.js"></script>
<script src="js/edid-toolkit.js"></script>
<script src="js/edid-toolkit-ui.js"></script>
<script src="js/edid-fields-data.js"></script>
<script src="js/edid-fields-ui.js"></script>
<script>
  // 二进制 → 结构化对象
  var report = EDIDDecoder.decode(bytes);        // { ok, base, extensions, ... }

  // 模型 → 二进制（校验和自动生成）
  var model = EDIDEncoder.defaultModel();        // 也可以先套用预设
  EDIDEncoder.FORMAT_PRESETS['4k'].apply(model);
  var out = EDIDEncoder.encode(model);           // { bytes, hex, warnings }

  // 校验
  var check = EDIDValidator.validate(bytes);
  // { isValid, status, errors[], warnings[], info[], summary, messages, decoded }

  // 时序
  var t = EDIDTiming.computeCVT({ width: 2560, height: 1440, refreshRate: 144, rbVersion: 2 });
  EDIDTiming.modeline(t);
  EDIDTiming.xrandrNewmode(t);
</script>
```

主要导出：

| 全局对象 | 内容 |
| --- | --- |
| `EDIDCore` | 常量表（`ESTABLISHED`、`CEA_VIDEO_CODES`、`SPEAKER_ALLOCATION`…）与工具（`bytesToHex`、`checksum`、`manufacturerFromBytes`、`chromaToXy`、`sRGBChromaticity`、`establishedKey`…） |
| `EDIDTiming` | `computeCVT`、`computeGTF`、`verticalSyncFor`、`modeName`、`modeline`、`xrandrNewmode`、`xrandrAddMode`、`xrandrAddOutput`、`timingRows`、`compare(cvt, gtf)`、`PRESETS` |
| `EDIDDecoder` | `decode(bytes)`、`decodeHexString(hex)`、`parseBase`、`parseDescriptor`、`parseDTD` |
| `EDIDEncoder` | `encode(model)`、`defaultModel()`、`defaultDTD()`、`dtdFromTiming()`、`packDTD()`、`ceaHdExtension()`、`cea4kExtension()`、`FORMAT_PRESETS`（`1080p` / `1440p` / `4k` / `ultrawide` / `laptop` / `legacy` / `hdr`） |
| `EDIDValidator` | `validate(bytes)`、`checkDTD(dtd)` |
| `EDIDReport` | `decodeReport`、`validationReport`、`timingReport`、`hexViewer`、`chromaPlot`、`kv`、`card`、`chip`、`tableHtml`、`esc` |
| `EDIDFieldsData` | 字段详解数据层：`sections`（按 `base` / `cta` / `hdmi` / `displayid` 分组的字段数组，每个字段含 `func` / `how` / `effect` / `hw` 四维度与可选 `bits` 位域表）、`groups`、`meta` |
| `EDIDFieldsUI` | 字段详解渲染层：`init()`（在 `#ef-root` 内渲染英雄区、分组筛选、粘性目录与字段卡片，支持展开/收起与滚动高亮） |
| `MCCS` | `buildGetVCP`、`buildSetVCP`、`buildSaveSettings`、`buildVcpReset`、`buildGetCapabilities`、`buildRaw`、`build(kind, opts)`、`parseReply`、`verifyChecksum`、`describe`、`parseCapabilities`、`vcp`、`vcpName`、`vcpText`、`formatValue`、`toDdcutil`、`toI2cTransfer`、`toCurl`、`toBridgeScript` |
| `MCCSData` | `VCP`（182 条码表）、`OPCODES`（9 条操作码）、`VALUES`（枚举值表） |
| `SERIAL` | `bytes`、`hex`、`hex2`、`hex4`、`concat`、`textToBytes`、`decodeBytes`、`eolBytes`、`eolLabel`、`printable`、`escapeText`、`hexdump`、`describeBytes`、`termNew`、`termFeed`、`termText`、`termSize`、`termHTML`（终端缓冲与 ANSI 颜色渲染）、`sniffMode`（内容嗅探）、`stamp`、`bridgePort`、`webPort`、`mergePortLists`、`matchPort`、`transportOrder`、`transportName`、`normalizeCfg`、`toWebSerialOptions`、`toBridgeArgs`、`presetBytes`、`makeWebSerialTransport`、`makeBridgeTransport` |
| `SERIALData` | `BAUDS`、`DATA_BITS`、`PARITY`、`STOP_BITS`、`FLOW`、`EOL`、`SEND_ENCODING`、`RECV_ENCODING`、`RX_VIEWS`、`PRESETS`（AT / SCPI / 控制字符）、`WEB_SERIAL_LIMITS` |
| `CIE` | `matrix`（`mulMatVec` / `mulMatMat` / `invMat`）、`decode` / `encode`（传递函数）、`buildRGBMatrix`、`adaptationMatrix`、`pipeline`、`rgbToXyz` / `xyzToRgb`、`convert`（`XYZ_to_xyY` / `xyY_to_XYZ` / `xy_to_CCT` / `CCT_to_xy` / `XYZ_to_Lab` / `Lab_to_XYZ` / `ab_to_LCH` / `LCH_to_ab` / `XYZ_to_Luv` / `Luv_to_XYZ` / `xy_to_uv60` / `xy_to_uv76` / `uv76_to_xy`）、`outOfGamut`、`deviceRGB`、`srgb8`、`rgbHex` / `parseHex`、`compute`、`envInfo`、`locusPoints` / `denseLocus` / `pointInLocus`、`planckianPoints`、`nearestPlanck`（最近黑体点 + Duv）、`diagramBase` / `diagramOverlay` / `baseKey`（均可传 `space: 'xy' | 'uv'` 切换两种色度图）、`pickXYZ` / `pickAt` / `atSvgPoint`、`readout`、`FIELD` / `SKIP` |
| `CIEData` | `ILLUMINANTS` / `ILLUMINANT_ORDER`（A / C / D50 / D55 / D65 / E）、`RGB_SPACES` / `RGB_ORDER`（sRGB / AdobeRGB / Display P3 / Rec.709 / Rec.2020 / ProPhoto）、`ADAPT` / `ADAPT_ORDER`（Bradford / Von Kries / XYZ Scaling / None）、`SPECTRAL_LOCUS` / `LOCUS_TICKS`、`DIAGRAM_THEME` |

两个传输适配器（`makeBridgeTransport` / `makeWebSerialTransport`）对外是同一组方法，
所以换传输不用改调用方：

```js
<script src="js/serial-data.js"></script>
<script src="js/serial.js"></script>
<script>
  // 桥接：一个进程同时提供 DDC 与串口，base 可指向任意回环端口
  var t = SERIAL.makeBridgeTransport({ base: 'http://127.0.0.1:8760' });
  t.list().then(function (r) { console.log(r.ports.map(function (p) { return p.label; })); });
  t.on('data', function (bytes) { console.log(SERIAL.hex(bytes)); });
  t.open({ port: 'COM15', baud: 115200 });          // 参数经 toBridgeArgs 落到 ps1
  t.write(SERIAL.bytes('41 54 0D 0A'));

  // 终端语义：把字节流解释成一块「屏幕」
  var st = SERIAL.termNew();
  SERIAL.termFeed(st, '123\r67');  SERIAL.termText(st);   // '673'
  SERIAL.termFeed(st, 'AT');       SERIAL.termText(st);   // '67AT'（覆盖不是追加）

  // 这段数据像不像终端输出？
  SERIAL.sniffMode(SERIAL.bytes('1B 5B 32 4A')).mode;     // 'terminal'

  // 换传输时它自己会告警哪些参数被降级
  SERIAL.toWebSerialOptions({ stopBits: 1.5 }).warnings;  // [ '…将按 2 位打开——需要它请改用本地桥接' ]
</script>
```

色彩空间引擎同理（`cie-data.js` → `cie.js`）：

```html
<script src="js/cie-data.js"></script>
<script src="js/cie.js"></script>
<script>
  var env = { wp: 'D65', space: 'sRGB', adapt: 'Bradford' };   // 白点 / RGB 空间 / 色度适应

  // 六组坐标互为输入输出：给一组原始值，其余全部算出
  // raw 的键就是界面上的输入框 id（列表见 CIE.FIELD；CIE.SKIP 给出该来源下不必回填的框）
  var r = CIE.compute('xyY', { 'cie-xy-x': 0.3127, 'cie-xy-y': 0.3290 }, env);
  // r.text   → { X: '95.047', Y: '100.000', …, cct: '6504', hex: '#FFFFFF', … }（已格式化的字符串）
  // r.values → 同样内容、键为 DOM id，可直接写回界面
  // r.xyz / r.xyY / r.lab / r.luv / r.lchab / r.lchuv / r.rgb8 / r.hex / r.oog / r.planck …

  // 色度 ↔ 色温（McCamy 近似；算不出返回 null）
  CIE.convert.xy_to_CCT(0.3127, 0.3290);   // 6504（D65）
  CIE.convert.CCT_to_xy(6500);             // 黑体轨迹反算 [x, y]

  // 偏离黑体轨迹时，用「最近黑体点 + Duv」判断这个温度可不可信
  CIE.nearestPlanck(0.30, 0.60);           // { T, duv, u, v }；|Duv| > 0.05 时界面把 CCT 显示成「—」

  // 设备 RGB / 色域
  CIE.srgb8(env, r.xyz);                   // 该 XYZ 在 sRGB 下的 8 位 RGB
  CIE.rgbHex([255, 128, 0]);               // '#FF8000'（8 位值 → HEX）
  CIE.outOfGamut([1.2, -0.1, 0.4]);        // true（线性 RGB 超出 0–1）

  // 色度图：底层只随主题 / 背景开关（可用 CIE.baseKey 做缓存键），叠加层随白点 / 空间 / 取点
  var bg = CIE.diagramBase({ theme: 'dark', background: true, cell: 6 });  // 内联 SVG 片段
  var fg = CIE.diagramOverlay({ env: env, theme: 'dark', xy: [0.3127, 0.3290] });
  CIE.pickAt(env, 0.33, 0.33);             // 取点 → { x, y, Y, XYZ }，亮度取「该色度下不超色域」的最大值
</script>
```

### 8.1 EDID 工具箱引擎（字节网格编辑器）

EDID 分类下的「工具箱」页由两个模块构成，**逻辑与界面分离**，都可以单独复用：

- **`js/edid-toolkit.js`（纯逻辑，不碰 DOM，可在 Node 里直测）**
  - `EDIDToolkit.regionAt(bytes, offset)` — 某个字节属于哪个结构区（基础块 10 区 + CTA / DisplayID 扩展块分区）
  - `EDIDToolkit.layout(bytes)` — 把整份 EDID 切成分区序列
  - `EDIDToolkit.buildEDID(opts)` — 按规范拼装一份 EDID（基础块 + CTA 扩展块）
  - `EDIDToolkit.refreshChecksums(bytes)` / `checksumStatus(bytes)` — 重算与检查各块校验和
  - `EDIDToolkit.buildTemplate(id)` — 8 个预置模板
  - `EDIDToolkit.toIntelHex` / `toHexDump` / `toCommaHex` / `toSpaceHex` — 四种导出格式
  - `EDIDToolkit.deriveTiming(preset)` — 走 `EDIDTiming.computeCVT`（CVT-RB），与「Timing · 时序计算」页同源
- **`js/edid-toolkit-ui.js`（界面层）** — 字节网格编辑器、字段说明、概要、五步向导、模板库 UI

```js
// Node 里直接生成一份 4K60 HDMI EDID 并检查校验和
var bytes = EDIDToolkit.buildEDID({
  interfaceKey: 'hdmi20', manufacturer: 'ACM', productCode: '0001',
  monitorName: 'MyMonitor', bitDepth: 10, extCount: 1
});
EDIDToolkit.checksumStatus(bytes);       // [{ block: 0, valid: true }, { block: 1, valid: true }]

// 改一个字节，校验和自动重算
EDIDToolkit.setByte(bytes, 20, 0xA0);
```

> **与原工具的差异**：本页是按 **EDID 1.4（VESA）与 CTA-861.3** 独立实现的，修正了公开工具
> INFINIDISPLY EDID Toolkit V1.0 中若干与规范不符的字节拼装：byte 20 的位深码与接口码位域重叠、
> DTD byte 17 的极性位与 sync scheme 位序、Established byte37 bit0 的含义、Short Audio Descriptor
> 的采样率 / 位深位权重、Range Limits 描述符 byte10 写成了保留值、DisplayID 扩展标签误写为 0x20、
> 以及 VIC ≥ 128 在 Video Data Block 中的归属。原工具的 I2C EEPROM 编程器依赖 CH341A 硬件与
> 本地后台服务（`127.0.0.1:9860`），纯静态站点无法实现，故未收录。

---

## 9. 自测

> 发布仓库包含 `index.html` + `css/` + `js/` + `data/` + `tools/`，**不含测试脚本**（测试在仓库外的 `_ref/`）。下面两种方式都不需要安装任何第三方包，可随时用来验证引擎是否完好。

### 9.1 Node 里跑一遍（推荐）

引擎文件是普通脚本，用 `vm.runInThisContext` 在同一个全局上下文里依次加载即可（它们靠 `window`/`global` 互相引用，所以**必须共享同一个上下文**）：

```js
// check.js —— 放在 x-macro-lab/ 下，执行：node check.js
const fs = require('fs'), vm = require('vm');
['edid-core', 'timing', 'edid-decoder', 'edid-encoder', 'edid-validator', 'edid-report']
  .forEach(f => vm.runInThisContext(fs.readFileSync('js/' + f + '.js', 'utf8'), { filename: f }));

// 1) 7 套预设：组包 → 自校验，应当零错误
Object.keys(EDIDEncoder.FORMAT_PRESETS).forEach(key => {
  const m = EDIDEncoder.defaultModel();
  EDIDEncoder.FORMAT_PRESETS[key].apply(m);
  const out = EDIDEncoder.encode(m);
  const v = EDIDValidator.validate(out.bytes);
  console.log(key.padEnd(10), out.bytes.length + 'B', v.status, 'err=' + v.errors.length, 'warn=' + v.warnings.length);
});

// 2) 编解码往返：encode → decode，厂商/产品码应当一致
const m = EDIDEncoder.defaultModel();
EDIDEncoder.FORMAT_PRESETS['4k'].apply(m);
const bytes = EDIDEncoder.encode(m).bytes;
const d = EDIDDecoder.decode(bytes);
console.log(d.ok, d.base.manufacturer, d.base.productCode);

// 3) 时序：CVT 与 GTF 对比
const cvt = EDIDTiming.computeCVT({ width: 2560, height: 1440, refreshRate: 144, rbVersion: 2 });
const gtf = EDIDTiming.computeGTF({ width: 2560, height: 1440, refreshRate: 144 });
console.log(EDIDTiming.modeline(cvt));
console.log(EDIDTiming.compare(cvt, gtf).recommendation);
```

### 9.2 浏览器控制台里跑一遍

打开页面后按 F12，在控制台直接输入（引擎已挂在 `window` 上）：

```js
Object.keys(EDIDEncoder.FORMAT_PRESETS).map(k => {
  const m = EDIDEncoder.defaultModel();
  EDIDEncoder.FORMAT_PRESETS[k].apply(m);
  const v = EDIDValidator.validate(EDIDEncoder.encode(m).bytes);
  return k + ' → ' + v.status + ' / err=' + v.errors.length;
});
```

### 9.3 界面层

界面（`app.js`）依赖真实 DOM，需要 [jsdom](https://www.npmjs.com/package/jsdom) 才能自动化。jsdom **不是**项目依赖，装在目录之外即可，避免污染这个纯静态仓库：

```bash
mkdir /tmp/edid-domtest && cd /tmp/edid-domtest && npm install jsdom
NODE_PATH=/tmp/edid-domtest/node_modules node your-dom-test.js
```

Windows 上把 `NODE_PATH` 换成 `C:\...\edid-domtest\node_modules` 即可。

> 本项目的测试脚本（`_ref/test-*.js`，覆盖编解码往返、时序矩阵、报告层、时序对比、伽马、
> DDC/CI 协议、串口协议与传输适配器、技术博客数据与渲染层（含 DSC 长文的覆盖度与示意图一致性）、
> CIE 1931 色彩空间，以及 jsdom 驱动的界面层）都在仓库外的 `_ref/`，不会随静态站点发布。
> 当前基线：**108（edid）/ 356（timing）/ 2094（render）/ 20095（vtc）/ 258（mccs）/ 269（serial）/ 521（cie）/ 106（gamma）/ 5116（blog）+ 界面 158（app-dom），全部 0 失败**
> 另有工具箱专项测试：`_ref/_test_edid_toolkit.js`（字节拼装与导出逻辑 106 项）、`_ref/test-edid-toolkit-dom.js`（界面交互 54 项），均 0 失败。
> （依次为 `test-edid` / `test-timing` / `test-render` / `test-vtc` / `test-gamma` /
> `test-mccs` / `test-serial` / `test-blog` / `test-cie`，最后是 `test-app-dom`）。

---

## 10. 技术博客（Technology Blog）

### 10.1 分层

和其余页面一样是「数据 → 纯渲染 → DOM 接线」三层，因此绝大部分逻辑可以在 Node 里直接测：

- `js/blog-data.js` —— 纯数据。`BLOGData.posts` 是文章数组，每个 `post` 由 `chapters → sections → subs`
  三级组成，每个节点下是 `blocks` 数组。block 有 7 种类型：`p`（段落）、`list`（列表）、`dl`（定义表）、
  `table`（表格）、`callout`（提示框，`info/warn/ok/key` 四种）、`fig`（插入示意图）、`quote`（引文）。
  段落文本支持四种行内标记：`**粗体**`、`` `代码` ``、`[文字](链接)`、`==高亮==`。
  示意图统一登记在 `BLOGData.figures` 字典里（多篇文章共用一张登记表，键不重名），全部是**内联 SVG**，
  颜色取 `var(--*)`，因此跟随明暗主题变化，且不产生任何外部请求。
  每篇 `post` 可自带 `glossary`（术语表）与 `source`（来源说明），缺省时才回落到全局默认值。
- `js/dsc-data.js` / `js/hdmi-data.js` —— DSC / HDMI 2.1 两篇长文的数据层。与 `blog-data.js`
  **同构**：加载时把自己那篇 `post` `push` 进 `BLOGData.posts`，并把它用到的 9 张示意图
  登记进 `BLOGData.figures`。
  因此「加一篇新文章」= 新增一个数据文件 + 在 `index.html` 里多加一行 `<script>`，渲染层一行都不用改。
  第九篇 `js/fw-architecture-data.js` 同样只是往 `posts` 里 `push` 一条，但它额外带了
  「去标识化」约束（见 §10.11）：数据层与 DOM 测试都会扫描全篇可见文本，禁止出现具体平台标识。
- `js/blog.js` —— 只把数据渲染成 HTML 字符串（`renderArticle` / `renderToc` / `renderGlossary` /
  `renderSource` / `renderPicker`），**不碰 DOM**。所有可见文本先转义再套行内标记，
  所以 `[x](javascript:...)` 之类不会变成可点链接。`renderGlossary` / `renderSource` 接受可选的
  `post` 参数，用来呈现**这一篇自己的**术语表与来源（首篇指向 TFTCentral，DSC 篇指向 VESA，
  HDMI 篇指向 HDMI Forum）。
- `js/app.js` 里的 `initBlog()` —— 只负责填槽位、接管目录锚点的平滑滚动、以及滚动侦测
  （当前节高亮 + 所在章展开 + 阅读进度条）；切篇后同步重算侦测状态。

### 10.2 新增一篇文章

往 `BLOGData.posts` 里加一个对象即可：页面会自动出现文章切换条（只有一篇时不显示），
目录、阅读时长、术语表、正文全部自动生成。现有九篇都是这么来的 ——
`blog-data.js` 是第一篇，《显示流压缩（DSC）解析》《HDMI 2.1 规范解析》、
《DisplayPort 2.1 规范解析》《显示器先进技术汇编（2026）》、
《Adaptive-Sync CTS 认证测试规范（r1.1）》《嵌入式 DisplayPort（eDP）v1.5a 解析》、
《显卡接口能力矩阵与 EDID 调试参考》与《显示控制器固件架构设计》分别由
`dsc-data.js` / `hdmi-data.js` / `dp-data.js` / `display-tech-compilation-data.js` / `adaptive-sync-cts-data.js` / `edp-data.js` / `gpu-matrix-data.js` / `fw-architecture-data.js` 在加载时追加上去。

标题写法：中文 `title` 保持**简短**（用于左侧切换条的 chip 与 hero 大标题），完整规范全称放在
`titleEn`（hero 里以小字副标题形式跟在中文标题下方）。新增文章时同样遵守，避免切换条被长标题挤爆。

深链：`index.html?tab=blog` 打开专栏（默认首篇），`index.html?tab=blog&post=dsc` 直接定位到 DSC 那篇、
`index.html?tab=blog&post=hdmi` 定位到 HDMI 那篇、`index.html?tab=blog&post=dp` 定位到 DP 2.1 那篇、
`index.html?tab=blog&post=display-compilation` 定位到技术汇编篇、
`index.html?tab=blog&post=adaptive-sync-cts` 定位到 Adaptive-Sync CTS 篇、
`index.html?tab=blog&post=edp` 定位到 eDP v1.5a 篇、
`index.html?tab=blog&post=gpu-matrix` 定位到显卡接口矩阵篇、
`index.html?tab=blog&post=fw-architecture` 定位到固件架构篇；
`post` 取值不认识时按首篇处理，不会报错。

### 10.3 首篇《显示器进阶技术全解》· 来源与版权

译自 **TFTCentral** 的 *Technologies*（进阶技术）专题：
<https://tftcentral.co.uk/advanced>。原文版权归 TFTCentral 所有。

- 译文按原文四大章节的顺序完整翻译并重新分节，术语按国内显示行业惯例处理（过驱 / 过冲、
  黑帧插入、扫描背光、动态对比度…），页面末尾附中英术语对照表。
- **原文插图没有随文转载**：站内 5 张示意图由本项目按原文所述原理自行绘制为内联 SVG，
  这也是「站点不引用任何远程资源」这条约定的必然结果（`_ref/test-blog.js` 里有断言兜底）。
- 译文定位是**技术资料整理**，不替代原文；涉及厂商宣传口径的段落均按原文语气保留了质疑视角。
- 原文成文于 2010 年前后，提到的具体型号（FP241WZ、245T、LCD24WMGX3、2233RZ、XL2410T…）
  多为当年产品，原理部分仍然适用，选购请以当前在售机型为准。

### 10.4 第二篇《显示流压缩（DSC）解析》· 来源与版权

按 **VESA Display Stream Compression (DSC) Standard v1.2a**（2017-01-18）整理的中文技术解析：
<https://vesa.org/vesa-stds/>。标准原文版权归 VESA 所有。

- 共 **12 章 54 节**，行文顺序基本对齐标准正文：为什么需要压缩 → 整体架构与三层模型 →
  色彩变换（可逆 YCoCg-R）与行存储 → 三种预测 MMAP / BP / MPP 与量化 →
  索引色历史 ICH → 熵编码 DSU-VLC → 速率控制 RC → 比特流组装（子流 / 切片 / chunk）→
  PPS 图像参数集 → v1.2 新增内容 → 硬件实现与取舍 → 速查与回顾。
- 文中 9 张示意图（链路分层、编码流水线、分组预测、BP 预测、ICH、速率控制回路、切片、
  码流容器等）均为**按标准所述原理自行绘制**的内联 SVG，**没有转载标准的原图与原表**。
- 标准里的 Table 6-2（QP → qLevel 映射）在 PDF 抽文字时会丢行末数值，因此正文只保留
  可确证的**表结构**（0–31 行 × 8/10/12/14/16 bpc 分列，qLevel 是右移位数），
  不复述无法确证的逐格数值 —— 需要精确值请查标准原件。
- 译文/整理稿定位是**技术资料梳理，不是官方译文**，页面里也写明了这一点；
  实现相关结论（延迟、缓冲、平坦度信令）以标准正文与自家 IP 数据手册为准。

### 10.5 第三篇《HDMI 2.1 规范解析》· 来源与版权

按 **HDMI Specification Version 2.1**（HDMI Forum，518 页，替代 HDMI 2.0b 并以引用方式并入 HDMI 1.4b）
整理的中文技术解析：<https://www.hdmi.org/>。规范原文版权归 HDMI Forum, Inc. 所有，
商业使用需另行获得 HDMI Licensing Administrator, Inc. 许可。

- 共 **13 章 42 节**，行文顺序对齐规范正文：概述与营销名 → 连接器与 Category 3 线缆 →
  TMDS（340→600 Mcsc）→ FRL（速率档位与电气）→ 链路训练（LTP / LTS）→ FRL 链路层
  （Tri-Byte / FRL 包 / 字符块 / 超块 / RS FEC / 16b18b）→ 视频格式（VIC / 4:2:0 / BT.2020 / A·B）→
  VRR 与 FVA → 压缩视频传输（DSC 1.2a）→ 音频与 eARC → 控制与发现（E-EDID / HF-VSDB / SCDC / ALLM）→
  CEC 2.0 与中继器 → 速查与回顾。
- 文中 9 张示意图（端到端系统、Type A 引脚、TMDS 行结构、FRL 带宽阶梯、训练状态机、
  FRL 封装层级、VRR/FVA 时序、eARC 系统、8 bpc FRL 配置速查）均为**按规范所述机制自行绘制**的
  内联 SVG，**没有转载规范的原图与原表**。
- 第 13 章的「8 bpc 非压缩 FRL 配置速查表」按规范 Table 7-32 的可确证条目整理
  （格式 → 每 Lane 速率 / Lane 数）；10 / 12 bit 的对应表（Table 7-33 / 7-34）未逐行复述，
  需要时请查规范原件。
- 整理稿定位是**技术资料梳理，不是官方译文**；产品合规请以规范原文与 HDMI CTS 为最终依据。

### 10.6 第四篇《DisplayPort 2.1 规范解析》· 来源与版权

按 **VESA DisplayPort (DP) Standard Version 2.1**（VESA，2022-10-10，1560 页，替代并归并 DP 2.0）
整理的中文技术解析：<https://www.vesa.org/>。标准原文版权归 VESA 所有，商业使用需遵循 VESA 的会员与采纳条款。

- 共 **13 章 39 节**，行文顺序对齐规范正文的五大块：概述与版本演进 → 端到端系统与分层架构 →
  PHY（主链路构成与速率表 / 8b·10b 与 128b·132b 编码 / 连接器与线缆）→ 128b/132b 编码与 RS(198,194) FEC
  → 链路训练与 LTTPR → SST 单流与 MST 多流 → AUX 通道与 DPCD → 带宽预算 / DSC 强制 / UHBR 线缆认证
  → Adaptive-Sync 与 Panel Replay → DP over USB4 隧道化与 Type-C Alt Mode → 速查表 → 规范导读。
- 文中 9 张示意图（端到端系统、Lane 与通道分工、两种编码对比、128b/132b 发送流水线、链路训练、
  SST 流映射、MST 拓扑、AUX 事务、带宽阶梯）均为**按规范所述机制自行绘制**的内联 SVG，
  **没有转载规范的原图与原表**。
- DP 2.1 没有引入新的链路速率，而是把 DP 2.0 留下的「可插拔线缆能否跑 UHBR、USB4 隧道带宽怎么分」
  等落地问题补齐并冻结；读 2.1 时应与 2.0 的链路 / PHY 章节对照。
- 整理稿定位是**技术资料梳理，非官方译文**；产品合规请以规范原文与 DP CTS 为最终依据。

### 10.7 第五篇《显示器先进技术汇编（2026）》· 来源与版权

一份面向测试设备研发工程师的**学习性产业与技术汇编**（非任何规范的官方译文，也不转载规范原文图表），
数据来自公开行业资料整理（SID Display Week 2026 与各厂商 2026 年度发布、行业媒体与标准组织文件，整理于 2026-10-19）：
<https://www.sid.org/>。标准与数据请以 IEC / VESA / 国标官方发布版本为准。

- 共 **11 章 33 节**，按「技术原理 + 2026 产业状态 + 测试标准 + 学习路径」组织：技术全景速览 →
  OLED（Tandem / QD-OLED / 印刷 OLED / ViP）→ LCD 的 Oxide 背板与四基色 → Micro LED 与近眼微显示
  → 车载 / 电子纸 / 裸眼 3D 应用纵深 → 接口信号与 AI 融合 → 关键指标演进 → 产业格局 →
  测试标准与量检测 → 学习路径与资料 → 参考资料。
- 文中 8 张示意图（技术全景、OLED 三种成膜路线、Micro LED 三条应用家族、接口带宽对比、
  测试与标准分层、学习路径四阶段、产业格局、指标演进）均为**按所述机理自行重绘**的内联 SVG，
  **没有转载任何规范的原图或原表**。
- 末节给出从基础光学到前沿产业的四阶段学习路径，以及教材、在线资源、会议与标准获取渠道清单；
  对测试方向建议优先吃透 IEC 62341 与 VESA 认证体系，再补 DeMura 与 AOI/PL 巨量检测原理。
- 整理稿定位是**学习性中文汇编**，仅供技术速查与学习；实际产品规格与标准请以官方原文为准。

### 10.8 第六篇《Adaptive-Sync CTS 认证测试规范（r1.1）》· 来源与版权

按 **VESA Adaptive-Sync Display Certification Test Specification Revision 1.1**（VESA，2023-05-19，89 页）
整理的中文技术解析：<https://www.vesa.org/>。规范原文版权归 VESA 所有，认证相关事宜请以 VESA 与
DisplayPort 认证计划官方文件为最终依据。

- 共 **12 章 42 节**，行文顺序对齐规范正文：认证框架与两个 logo 等级（MediaSync Display 媒体播放 ≥48/≤60 Hz、
  无等级后缀；AdaptiveSync Display 游戏 + 低延迟 ≤60/≥144 Hz、带 144/240 之类等级后缀）→ 测试环境
  （温度 23±5 ℃、≥30 分钟预热、仪器与被测软件、源设备要求）→ OSD 标注强制项（logo 形态、等级后缀、
  最低刷新率、HDR 标注）→ 认证与 HDR-1000+ 测试顺序 → 刷新率 / 闪烁（JEITA 法 FlickerMAX ≤ −50 dB）→
  灰阶响应 G2G（9×9 共 64 项过渡，Delta-PQ 过冲 / 欠冲容差网格）→ 视频丢帧 → 视频抖动（双图差分 ±0.5 ms 判据）
  → HDR 模式测试 → 附录与速查。
- 文中 8 张示意图（两等级对比、Delta-PQ 容差热力网格、预热流程、闪烁扫描曲线、G2G 9×9 网格、
  丢帧测试图样、抖动双图差分、HDR 占空比）均为**按规范所述判据自行绘制**的内联 SVG，
  **没有转载规范的原图或原表**。
- 受「站点零外链」约定与 `test-blog.js` 断言约束，所有色块一律用 `var(--*)` 透明度表达幅度
  （而非硬编码色相），且全文 `imgs = 0`。
- 整理稿定位是**技术资料梳理，非官方译文**；具体测试阈值、仪器型号与认证流程以规范原件与
  VESA 认证实验室指引为准。

### 10.9 第七篇《嵌入式 DisplayPort（eDP）v1.5a 解析》· 来源与版权

按 **VESA Embedded DisplayPort (eDP) Standard Version 1.5a**（VESA，2023-02-27，447 页，基于 DisplayPort Standard v2.1）整理的中文技术解析：<https://www.vesa.org/>。标准原文版权归 VESA 所有，链路层实现（尤其 ASSR）与认证请以 VESA 与 DisplayPort 认证计划官方文件为最终依据。

- 共 **13 章 44 节**，行文顺序对齐规范正文的脉络：概述与 eDP/DP 差异总表 → 典型系统实现 → MSO 多 SST 操作（分段面板与像素重叠）→ 电气规范扩展（参考点 / HBR3 与自定义链路速率 / 眼图与 TP3_EQ）→ ALPM（AUX-wake / AUX-less 与 LFPS·ACDS 低功耗状态）→ PSR1/PSR2（RFB 与选择性更新）→ AUX_FRAME_SYNC（基于 GTC 的帧同步）→ Adaptive-Sync（FAVT/AVT）→ Panel Replay 面板重放 → ARP 自适应刷新 → DSC 与 FEC 在 eDP 下的特殊用法 → AUX 背光与分区调光、多点触控、显示电源时序 → 速查与展望。
- 文中 8 张示意图（端到端系统、eDP 与 DP 差异总表、MSO 拓扑、PSR 状态机、PSR2 选择性更新、ALPM 信令流、Panel Replay 与 PSR 对比、上电时序）均为**按规范所述机制自行绘制**的内联 SVG，**没有转载规范的原图或原表**。
- 受「站点零外链」约定与 `test-blog.js` 断言约束，示意图全程只用 `var(--*)` 表达色块，且全文 `imgs = 0`。
- eDP 与标准 DP 在链路层不兼容（ASSR 替换了 DP 的加密握手），因此「eDP 屏接 DP 源」通常需要协议转换；整理稿定位是**技术资料梳理，非官方译文**，具体寄存器位（DPCD 0002Eh / 00116h / 00700h 等）与电气限值以规范原件为准。

### 10.10 第八篇《显卡接口能力矩阵与 EDID 调试参考》· 来源与版权

面向测试设备研发工程师的**源端能力与 EDID 声明交叉验证速查**，数据来自 NVIDIA / AMD / Intel 官方产品规格页、CTA-861.3 与 HDMI 2.1 规范、Linux DRM 驱动源码（`drm_edid.c` / `intel_dp.c` / `drm_dp_helper.h`）：<https://www.nvidia.com/en-us/geforce/graphics-cards/>。原始素材是一份面向 HT6316-EHDQ / HT6316-BHDQ 的 EDID 调试速查表，本篇将其重写为可发布的博客长文。厂商产品页与标准规范原文的知识产权归各自所有者。

- 共 **7 章 30 节**：为什么「HDMI 2.1」标签不携带带宽信息（FRL 六档阶梯）→ 市面显卡接口能力总表（NVIDIA 桌面 / 专业卡 / Intel Arc 与核显 / AMD Radeon 与 PRO / 移动版）→ 带宽算术（QHD 各刷新率 × DP 1.4 HBR3 与 HDMI FRL3/FRL4/FRL6 对照、三个临界值）→ EDID 检查清单（HF-VSDB 的 `Max_FRL_Rate` 与 `SCDC_Present`、byte 11/12 的五个 DSC 位、基础块 byte 20 的位深与接口类型、CTA Video Capability Descriptor、Display Range Limits 的 `Max Pixel Clock`、DPCD 0x060 与校验和）→ 按能力等级划分的 G1–G8 测试矩阵与 G6 黄金实验、Linux / Windows 命令速查 → 现象到责任方的判定流程与报告必记六项 → **逐型号速查**（第 7 章：标称与推算口径、台式机七个关键发现、十条通用规则、笔记本四个陷阱、档位分布统计、置信度边界）。
- 第 7 章的逐型号明细整理自一份检索截止 **2026-11-07** 的公开规格速查（各 OEM 官方规格页、Lenovo PSREF、Intel ARK、NVIDIA / AMD datasheet 等），共 445 条记录 / 19 个品牌；**按公开数据重新整理为便于查表的形式，未转载任何原始表格或截图**。「官方规格页 / 第三方权威 / 低置信度」三级置信度与「未标注 ≠ 漏查」的边界均在正文写明。明细数据放在独立文件里、不进文章 blocks，以免把长文阅读时长撑成几万字的表格。
- 文中 5 张示意图（带宽阶梯、FRL 档位阶梯、EDID 字节定位、测试矩阵分组、判定流程）均为**按所述机理自行绘制**的内联 SVG，**没有转载厂商数据表与规范原文的插图或原表**；受「站点零外链」约定约束，色值全程只用 `var(--*)`，且全文 `imgs = 0`。附带的交互速查表同样只加载本地数据，筛选 / 排序 / CSV 全在浏览器内完成，唯一的外向链接是「来源」列指向厂商公开规格页的 `<a href>`（不加载任何远程资源）。
- 三个必须记住的临界值：**QHD@220 10bpc = 26.57 Gbps**（超 DP 1.4 HBR3 仅 2.5%）、**FRL4 在 220Hz/10bpc 上余量 +6.6%**、**FRL3 在 220Hz/8bpc 上余量 +0.4%**。
- 显卡规格随厂商与具体 SKU 存在差异（AIB 可能改版接口配置），移动版接口数量与台式差异较大、常需转接；本篇定位是**学习性工程整理，非官方译文**，实际以手中设备实测为准。

### 10.11 第九篇《显示控制器固件架构设计》· 取材边界与版权

本篇是面向中文工程师的**原创中文整理，不对应任何单一原文**，也不是任何厂商、标准或资料的官方译稿。
写作时只抽取嵌入式显示控制器固件里可迁移的通用软件工程方法，并按下表做过去标识化处理，
以保证内容可以在公开站点发布。公开参考只用于对齐通用术语与编码风格：<https://docs.kernel.org/process/coding-style.html>。

| 处理对象 | 本篇的做法 |
| --- | --- |
| 芯片型号、产品代号、厂商名 | 一律不出现；全文用「显示控制器」「嵌入式固件」这类通用称谓 |
| 源码目录、文件名、构建文件名 | 不出现；改用「层入口」「功能域片段」「板级配置」等抽象说法 |
| 具体函数名与前缀 | 不出现；只讨论「层前缀 + 模块缩写 + 功能描述 + 动作」这类命名规则，示例为说明性占位符 |
| 寄存器、调试命令、总线器件地址 | 不出现；调试章节只讲分级与护栏 |
| 端口映射表、Flash 地址与容量、密钥位置 | 不出现；只讲「唯一转换点」与「按擦除块对齐」的规划方法，图为相对布局示意 |
| 人名、邮箱、保密标记、版本历史 | 不出现，也不引用任何原始页面或截图 |

- 共 **6 章 25 节**：非分层耦合网与单向依赖契约 → 模块边界与全局状态所有权 → 四段命名法与迁移规则 → 分布式构建、三层配置与端口映射解耦 → 初始化时序、运行期角色与版本横幅 → 调试命令、总线取舍、显示数据缓冲与存储分区规划，末尾附一份迁移自查清单。
- 文中 7 张示意图（耦合网对比、模块边界、命名结构、构建与配置、端口映射、初始化时序、分区布局）均为**按通用原理自行绘制**的内联 SVG，表格亦按通用方法重排；受「站点零外链」约定与 `test-blog.js` 断言约束，色值全程只用 `var(--*)`，且全文 `imgs = 0`。
- 附 **43 条中英术语对照表**。`_ref/test-blog.js` 与 `_ref/test-app-dom.js` 各有一组**去标识化断言**：把正文、标题、来源说明、术语表拼成可见文本后，检查其中不含任何具体厂商 / 型号 / 内部路径 / 十六进制地址等标记——后续往这篇加内容时，顺手抄回专有名词会被直接拦下。
- 本篇定位是**学习性原理整理**，示例数值与结构划分均为说明用，实际项目请以自己团队的约定、板级资料与实测结果为准。

---

## 11. 成长专栏

成长专栏是一个**多篇文章**的笔记本，与博客页同一套三层结构，但更薄；侧栏多了「文章切换条」与每篇自带的**自查 / 行动清单**。

### 11.1 内容来源

目前收录两篇，均为结构化重排笔记（要点提炼 + 结构重组，非逐字转载），版权归原作者所有：

1. **成年人基本功** —— 整理自小红书用户 **@空山素衣** 的视频
   [《25岁到30岁做到这些，你将领先同龄人十年》](https://www.xiaohongshu.com/explore/6ac09c7a0000000018014719)
   （时长 5:49，约 890 赞 / 881 收藏）：开篇 + 8 个正章，每章附视频时间点对照；原视频作者声明含 AI 生成内容。
2. **30 岁后的职场价值** —— 整理自微信公众号 **ProcessOn** 的文章
   [《为什么 30 岁以后，你的经验突然不值钱了？》](https://mp.weixin.qq.com/s/sCdt1GUJo7bYC1eIOeAVYA)
   （发布于 2026-10-10）：讲经验为何会贬值、经验如何被复用产生复利、30 岁后怎样重建职场价值，共 4 个部分。

### 11.2 分层

- `js/adult-data.js` —— 纯数据。`window.ADULTData = { meta, articles: [...] }`，
  每篇 `article` 内：`post`（与 `BLOGData.posts` 里的 post **完全同构**，`chapters → sections → blocks`，
  block 支持 p / list / table / callout / quote）、`checklist`（该篇的自查 / 行动清单）、`meta`（updated / sourceUrl）、
  以及 `picker` / `checklistTitle` / `checklistDesc` 等展示字段。
- `js/adult.js` —— 渲染适配层（挂 `window.ADULT`）：`renderArticle` / `renderToc` 直接**复用 `BLOG` 的实现**，
  自己只写 `renderHero` / `renderChecklist` / `renderSource` / `renderPicker`（来源措辞数据驱动，适配视频与文章两种来源），无 DOM 依赖，可在 Node 直测。
- `app.js` 的 `initAdult()` + `adultPick()`：填槽位（`#ad-side-slot` 含切换条 + 目录 / `#ad-hero-slot` / `#ad-post-slot` / `#ad-check-slot`）、
  接线切换条 / 目录锚点 / 清单勾选、滚动侦测（`adultSpy()`，与 `blogSpy()` 同款，切页时同步首算）；并支持深链 `?tab=adult&post=xxx`。

### 11.3 每篇的自查 / 行动清单

侧栏清单标题与条目随文章不同（基本功 8 项、职场价值 7 项），勾选状态存 `localStorage`：
首篇沿用历史键 `xm-adult-check`，其余用 `xm-adult-check-<articleId>`，刷新 / 重开浏览器不丢；全部勾完计数变绿。
存取都包了 try/catch，隐身模式等存储被禁的场景静默降级。

---

## 12. 色彩空间（CIE 1931 / CIE 1976）

### 12.1 分层

与其余页面一致，是「纯数据 → 纯逻辑 → DOM 接线」三层，因此可在 Node 里直接测：

- `js/cie-data.js` —— 纯数据：六种参考白点（A / C / D50 / D55 / D65 / E，各带归一化 XYZ）、
  六种 RGB 空间（基色色度 + 白点 + 传递函数 + 说明）、四套色度适应（Bradford / Von Kries /
  XYZ Scaling / 不换算的 3×3 矩阵）、光谱轨迹 29 点（380–700 nm）与波长刻度、
  色度图的两套配色（浅色 / 深色）。
- `js/cie.js` —— 纯逻辑：矩阵运算、传递函数解码 / 编码、RGB↔XYZ 矩阵推导、色度适应、
  六组坐标互转、Lab/Luv 与 LCH 极坐标、CCT（McCamy）、最近黑体点 + Duv、色域判定、
  色度图几何（坐标映射、光谱轨迹裁剪、底图 / 叠加层 SVG 生成）。**不碰 DOM**。
- `js/app.js` 里的 `initCIE()` —— 只负责填槽位、读写输入框、画 SVG、接指针事件。

### 12.2 六组坐标互为输入输出

XYZ / xyY / CCT / 设备 RGB 与 HEX / Lab / Luv（含 LCH）七类（共 21 个）输入框处于**同一张图**里：
改动任意一组并触发计算，其余各组立即更新。核心是 `CIE.compute(source, raw, env, prev)` ——
`source` 指明「这次是谁被改了」，`raw` 是全部输入框的当前值（键就是 DOM id），
`prev` 用来在 xyY / CCT 这类信息不足的来源下沿用上一次的亮度 Y。

实时计算开关打开时逐键重算；关闭时只有点「执行计算」才结算 —— 此时会先记账「最后被编辑的来源」，
否则按下按钮会用错来源。

### 12.3 色度图

- **内联 SVG，不是 canvas**：这是站点「零外链、可 `file://` 直开」约定的必然结果，
  SVG presentation 属性不认 `var()`，所以配色取 `cie-data.js` 里的真色值，并随明暗主题重画。
- **两种坐标系可切换**：**CIE 1931 xy**（450×480）与 **CIE 1976 u′v′**（450×450，
  两轴**严格等比**——u′v′ 的意义就是视觉均匀，横纵比例不能歪）。同一份色度数据在两个空间间
  射影变换（`xy_to_uv76` / `uv76_to_xy`），射影变换保直线，所以网格、紫线、色域三角形在
  两个空间里都仍是直线；取点、指针读数与色域三角形都跟随当前坐标系换算。
- **光谱轨迹是平滑的**：数据表只存 29 个 10 nm 锚点，直接连线棱角很重（最大转角 73°）；
  引擎里用 **Catmull-Rom 样条**在段内插值出 337 点的密折线（过全部锚点，相邻段最大转角降到 12°）。
  路径、`clipPath` 裁剪与射线法判定共用这同一份密折线——否则「线看着是圆的、背景裁剪却是尖的」。
- **背景 = 该色度下 sRGB 能达到的最饱和颜色**：6px 网格逐格求值，同行同色合并成一条
  `<rect>` 减少节点数，越出光谱轨迹的格子用 `clipPath` 裁掉。底层只随「主题 / 背景开关 / 图空间」变化，
  与白点、空间无关，所以 `CIE.baseKey(opts)` 给出的键可直接当缓存键。
- **叠加层随点变**：当前 RGB 空间的色域三角形（基色已做色度适应，所以换白点 / 换适应模型时
  三角形会跟着动）、参考白点标记、黑体轨迹、取点十字。
- **取点**：在图上点击 / 拖动（pointer 事件，鼠标 / 触屏 / 笔通吃）即把该色度写进 xyY；
  亮度取「该色度下刚好不超色域」的最大值，所以预览永远是最饱和的样子。越出色域会给出提示。

### 12.4 色温为什么需要 Duv 兜底

McCamy 是**近似**公式，色度一旦远离黑体轨迹（最典型的是光谱绿）它仍会硬算出一个数 ——
实测纯绿能算出 13 亿 K。所以页面另算 `CIE.nearestPlanck(x, y)`：在 1960 UCS 空间里找**最近的黑体点**
并给出带符号的 **Duv**，当 `|Duv| > 0.05` 或温度越出常规区间时把 CCT 显示成「—」。

---

## 13. 已知边界

- **DisplayID** 只解析到“分节”层级（标签/版本/长度/偏移），不做逐节内容解释；生成器也按分节字节原样写入。
- **VTB** 与**块映射表**同样只做结构与标签层面的处理。
- **HDMI Forum VSDB**（OUI `C4-5D-D8`）只读版本号，不展开其全部能力位。
- 音频数据块最多 10 个描述符；标准时序最多 8 组；描述符固定 4 个槽位——这些都是 EDID 规范本身的限制。
- 校验规则以 VESA 规范与 Linux `edid-decode` 的判定为参照，但个别厂商的“非标但可用”做法可能被报为警告，请结合实际情况判断。
- **时序对比**页中 CEA-861 / DMT 列只覆盖标准表内收录的模式；表内个别条目（如 DMT 0x0F）在参考数据源中即不完整，会显示“—”。自定义模式只约束总消隐量与像素时钟，前后沿按 CVT-RB 布局确定性地分配。隔行模式下 CVT 系列显示场有效行数（规范定义），CEA-861 / DMT 显示整帧行数。
- **伽马验证**页对 `.xlsx / .xlsm` 只读取每个工作簿的**第一个工作表**（OOXML 格式，与 Python 版工具一致），也直接支持 `.csv`（读取为单工作表，列按 A、B、C… 对应，行号按文本行号，支持 UTF-8 / UTF-16 / GB18030 与逗号、分号、Tab 分隔）；`.xls`（老二进制格式）不支持。平均 Gamma 的对数回归算法与内部 Python 版「Gamma Curve Verification Tool」逐点一致（含边界跳过规则），基准数据实测结果为 2.157。
- **伽马验证的内置数据集**（`data/` 内 6 份 CA410 实测数据 + 1 份灰阶占比表）是定版样本：内置模式下行号只能在已提取的区间（测量 271-526 / 占比 2-257）内收窄，列号固定为 A/G/E/F、B~G；需要其它列或整表其他区间时请切到「自定义上传 .xlsx / .csv」。

- **DDC/CI 控制**页必须配合 `tools/` 下的本地桥接才能操作硬件：浏览器没有访问 I²C 总线的 API，`file://` 或 GitHub Pages 上只能使用报文构建器、码表与能力字符串解析。桥接监听在回环地址并带 CORS 头，只接受本机页面发起的请求；在公共网络中不要把它暴露到 `0.0.0.0`。
- 显示器差异极大：capabilities 未声明某码不等于一定不支持（反之亦然，以实际读写结果为准）；`0xE0–0xFF` 是厂商自定义区间，同一个码在不同品牌含义完全不同。Windows 的 dxva2 路径只能寻址 `0x00–0xFF` 的单字节 VCP 码，`0xE2A002` 这类 24 位扩展码需要 `ddcutil`。实测本机 `DISPLAY1` 是虚拟显示器，能读 VCP 但读能力字符串会返回 `INVALID_MESSAGE_LENGTH`，属正常现象。

- **串口调试**页同样受浏览器限制：`file://` 下 Web Serial 一定不可用（需要 secure context），
  只有本地桥接这条路；桥接的串口后端只在 Windows 可用（`System.IO.Ports` 来自 PowerShell 自带的
  .NET，无需安装）。Linux / macOS 上目前只能走 Web Serial（Chrome/Edge + localhost）。
- Web Serial **拿不到 COM 号**，只给 VID/PID；想按 COM 号认设备、或需要 1.5 位停止位 /
  mark·space 校验 / XON/XOFF 时，必须用桥接（页面会把这些降级逐条告警出来）。
- 同一个串口**同一时间只能被一个程序打开**（串口是独占资源）。被串口助手 / 烧录工具 / IDE 的
  串口监视器占用时，打开会失败并提示「可能已被其他程序占用」，先关掉对方再试。
- 串口调试页的吞吐上限来自浏览器渲染：40 ms 轮询、界面按帧合并重绘，高波特率持续灌数据时
  显示会滞后于真实串口（数据本身不丢，桥接侧有 1 MB 环形缓冲，缓冲区被写满时才丢弃最旧的字节）。

- **色彩空间**页的色温是 **McCamy 近似**（不是查表迭代），只对黑体 / 日光附近可信；页面用
  「最近黑体点 + Duv」兜底，`|Duv| > 0.05` 或温度越界时把 CCT 显示成「—」，此时请以 Lab / Luv
  等绝对量为准。色度适应只有四套 3×3 线性模型（Bradford / Von Kries / XYZ Scaling / 不换算），
  不包括 CAT02 / CMCCAT2000 之类更复杂的模型。色域判定为「线性 RGB 是否落在 0–1（带 0.0005 容差）」，
  与参考实现一致；RGB 空间的传递函数只覆盖常见几种（分段 sRGB、纯 γ、BT.709 / BT.2020 OETF、ProPhoto），
  不做 OOTF / 色域映射。色度图背景按 sRGB 计算，与页面上所选 RGB 空间无关。

- **Technology Blog** 的 DSC 长篇是按 **VESA DSC v1.2a** 整理的**非官方中文解析**，不含标准原文的图与表：
  9 张示意图全部自行绘制；QP → qLevel 映射表（Table 6-2）在 PDF 抽文字时会丢行末数值，正文只复述
  可确证的**表结构**（0–31 行 × 8/10/12/14/16 bpc 分列），需要逐格精确值请查标准原件。文中涉及
  实现代价的判断（缓冲、平坦度信令开销、CBR/VBR 取舍）是标准正文与工程经验的归纳，落地请以自家 IP 数据手册为准。
- **Technology Blog** 的 HDMI 2.1 长篇同样是**非官方中文解析**，不含规范原文的图与表：
  9 张示意图全部自行绘制；第 13 章的 FRL 配置速查表只复述了 8 bpc 一档（Table 7-32）的可确证条目，
  10 / 12 bit 两档未逐行收录；营销名（4K100A/B、QMS、QFT 等）按规范 Table 2-1 整理，
  实际产品支持情况以厂商标称与实测为准。
- **Technology Blog** 的 DisplayPort 2.1 长篇同样是**非官方中文解析**，不含规范原文的图与表：
  9 张示意图全部自行绘制；RS(198,194) 的「每 194 符号纠 2 符号错」、UHBR 三档速率、DPCD 寄存器地址等
  关键数值按规范正文复述，链路余量与线缆认证的细节以规范原件与 DP CTS 为准。---

## 14. 说明

本项目的代码与文案为独立实现，功能对标 edidcraft.com。「时序对比」页的功能对标 Tom Verbeure 的
Video Timings Calculator（其 DMT/VIC 标准时序数据与 CVT 公式来自 VESA/CTA 公开规范，算法经交叉验证对齐）。
「伽马验证」页为内部 Python 版「Gamma Curve Verification Tool」的 Web 移植，数据读取、列/行配置与
平均 Gamma 算法与原工具保持一致；内置数据集即该工具配套的 CA410 实测样本（`data/` 目录，可下载）。
EDID / CEA-861 / DisplayID / CVT / GTF 的具体细节请以 VESA 与 CTA 官方规范为准。

「色彩空间」页的功能对标 [CIE 1931 Color Converter](https://zq-moonlight.github.io/cie1931-color-converter/)
（CIE Color Space Analyzer，作者 zq-moonlight），按本项目「数据 / 逻辑 / 界面」三层重写为可离线运行的
纯前端实现：矩阵、传递函数与色温公式来自公开的 CIE / IEC 规范与 Bruce Lindbloom 的色度学参考矩阵，
矩阵与白点数值在 `_ref/test-cie.js` 里逐项对照。原站的界面与代码**没有随文转载**，本页为独立实现。

「Technology Blog」页首篇为 **TFTCentral** 专题 *Technologies*（<https://tftcentral.co.uk/advanced>）
的中文翻译整理，第二篇《显示流压缩（DSC）解析》按 **VESA DSC 标准 v1.2a**（<https://vesa.org/vesa-stds/>）
整理，第三篇《HDMI 2.1 规范解析》按 **HDMI Specification 2.1**（<https://www.hdmi.org/>）整理，
第四篇《DisplayPort 2.1 规范解析》按 **VESA DisplayPort Standard 2.1**（<https://www.vesa.org/>）整理，
第五篇《显示器先进技术汇编（2026）》为公开行业资料的学习性汇编，
第六篇《Adaptive-Sync CTS 认证测试规范（r1.1）》按 **VESA Adaptive-Sync Display CTS r1.1** 整理，
第七篇《嵌入式 DisplayPort（eDP）v1.5a 解析》按 **VESA Embedded DisplayPort Standard v1.5a** 整理，
第八篇《显卡接口能力矩阵与 EDID 调试参考》按 NVIDIA / AMD / Intel 官方规格页与 CTA-861.3 / HDMI 2.1 规范整理，
其第 7 章的逐型号速查另依据各 OEM 官方规格页 / PSREF / ARK 等公开资料重新整理（检索截止 2026-11-07），
第九篇《显示控制器固件架构设计》为不对应任何单一原文的通用化原创整理（取材边界见 §10.11）；
原文及其中厂商资料、商标、型号名称的权利均归各自所有者；九篇均**未随文转载任何原文插图与表格**，
站内示意图全部自行绘制。版权声明见 [§10.3](#103-首篇显示器进阶技术全解-来源与版权)、
[§10.4](#104-第二篇显示流压缩dsc解析-来源与版权)、
[§10.5](#105-第三篇hdmi-21-规范解析-来源与版权)、
[§10.6](#106-第四篇displayport-21-规范解析-来源与版权)、
[§10.7](#107-第五篇显示器先进技术汇编2026-来源与版权)、
[§10.8](#108-第六篇adaptive-sync-cts-认证测试规范r11-来源与版权)、
[§10.9](#109-第七篇嵌入式-displayportedpv15a-解析-来源与版权)、
[§10.10](#1010-第八篇显卡接口能力矩阵与-edid-调试参考-来源与版权) 与
[§10.11](#1011-第九篇显示控制器固件架构设计-取材边界与版权)。
