# Daily English - 英语学习日常伴侣

## 1. Concept & Vision

一款为职场人设计的温暖英语学习伴侣。不是冰冷的打卡工具，而是像咖啡馆里的老朋友，每天陪你用英语思考世界。界面如晨间第一缕阳光般柔和，让学习变成一种期待。

## 2. Users

**Primary:** 25-40岁职场人，有一定英语基础，渴望在忙碌中保持英语能力

**Behavior patterns:**
- 通勤时刷新闻
- 睡前阅读放松
- 日记/复盘习惯
- 追求自我提升但时间碎片化

## 3. Core Features

### 每日新闻 (AI News)
- 获取当天AI/科技领域英文新闻
- 简洁的阅读界面，中英文对照开关
- 标记不懂的单词

### 睡前阅读 (Bedtime Reading)
- 每日推荐短篇英文小说/故事
- 护眼暗色模式
- 阅读进度追踪
- 生词高亮提示

### 单词复习 (Word Review)
- 一键跳转至配置的单词App（默认不背单词）
- 支持切换：扇贝/墨墨/不背/百词斩
- 本地记录每日复习意图

### 每日复盘 (Daily Reflection)
- 英文日记引导模板
- 心情/成就/反思分类
- 语音输入支持（英文识别）
- 自动同步到 Notion（可选）

## 5. Anti-References

- 不走Gamification路线（无徽章/等级/连续天数冲击）
- 不做打卡强迫症设计
- 不使用AI少女/卡通形象
- 避免用力过猛的渐变和阴影

## 6. Design Language

### Aesthetic Direction
温暖日常 + 简约高级。灵感来源：MUJI的克制、晨间日记本的温度、iOS原生应用的克制优雅。

### Color Palette
- Primary: #F5F0E8 (暖白 - 纸张质感)
- Secondary: #E8E0D5 (米灰 - 温暖底色)
- Accent: #C4A77D (琥珀金 - 重点强调)
- Text Primary: #3D3D3D (炭灰 - 舒适阅读)
- Text Secondary: #8A8A8A (中灰 - 次要信息)
- Background: #FAFAF8 (象牙白)
- Card: #FFFFFF (纯白卡片)
- Success: #7BA05B (橄榄绿)
- Night Mode BG: #1C1B18 (温暖黑)

### Typography
- 标题: "Source Serif 4" (衬线，优雅)
- 正文: "Inter" (清晰，现代)
- 强调: 600 weight
- 行高: 1.7 (阅读舒适)

### Spatial System
- 基础单位: 8px
- 卡片圆角: 16px
- 页面边距: 24px
- 组件间距: 16px

### Motion Philosophy
- 页面切换: 横向滑动，300ms ease-out
- 卡片展开: 纵向伸展，250ms ease-out-quart
- 按钮反馈: scale(0.97)，100ms
- 避免弹跳/弹性动画

## 7. Layout & Structure

### 首页 (Today View)
- 日期问候语（根据时间变化）
- 四个功能卡片网格
- 每日一句英文（可选）

### 导航
- 底部Tab导航: 首页 / 新闻 / 阅读 / 复盘
- 简洁图标 + 文字标签

### Responsive Strategy
- 移动端优先 (375px基准)
- 最大宽度480px（保持阅读舒适）

## 8. Component Inventory

### GreetingCard
- 时间感知问候语
- 日期显示
- 状态: 早安/午安/晚安

### FeatureCard
- 图标 + 标题 + 描述
- 悬停: 轻微上浮 + 阴影加深
- 点击: scale反馈

### NewsCard
- 标题 + 来源 + 时间
- 缩略图(可选)
- 阅读进度指示

### ReadingCard
- 书名/篇名
- 章节进度
- 预计阅读时间

### ReflectionInput
- 多行文本输入
- 分类标签选择
- 保存按钮

### WordShortcutCard
- 外部App图标
- 一键跳转按钮
- 今日复习状态

## 9. Technical Approach

### Framework
- React + Vite
- TailwindCSS (JIT模式)
- React Router

### State Management
- React Context + useReducer
- localStorage持久化

### Data
- AI新闻: 模拟数据（可扩展至API）
- 英文短篇: 内置精选故事
- 复盘: localStorage存储

### External Links
- 单词App跳转: URL Scheme (ham://, shanbay://等)
