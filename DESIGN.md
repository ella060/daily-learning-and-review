# Daily English - Design Specifications

## Color Palette

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| primary | #F5F0E8 | #252420 | Cards, surfaces |
| secondary | #E8E0D5 | #1C1B18 | Backgrounds |
| accent | #C4A77D | #C4A77D | CTAs, highlights |
| text | #3D3D3D | #E8E0D5 | Primary text |
| text-secondary | #8A8A8A | #A0A0A0 | Secondary text |
| background | #FAFAF8 | #1C1B18 | Page background |
| card | #FFFFFF | #252420 | Card surfaces |
| success | #7BA05B | #7BA05B | Success states |

## Typography

- **Headings**: Source Serif 4, serif, 600 weight
- **Body**: Inter, system-ui, sans-serif, 400/500/600 weights
- **Scale**: 12px / 14px / 16px / 18px / 24px
- **Line height**: 1.7 for body text, 1.3 for headings

## Spacing System

- Base unit: 4px
- Common values: 4, 8, 12, 16, 20, 24, 32, 48px
- Card padding: 20px
- Page margin: 16px
- Component gap: 12-16px

## Border Radius

- Cards: 16px (xl)
- Buttons/Inputs: 12px
- Tags: 8px
- Avatars: 50%

## Elevation

- Cards: box-shadow 0 1px 3px rgba(0,0,0,0.04)
- Hover cards: box-shadow 0 8px 30px rgba(0,0,0,0.08)
- Modals: box-shadow 0 25px 50px rgba(0,0,0,0.15)

## Motion

- Duration: 200-300ms
- Easing: ease-out-quart
- Page enter: fadeIn + translateY(8px), 300ms
- Card hover: translateY(-2px)
- Button press: scale(0.97)

## Components

### TabBar
- Fixed bottom, 64px height
- 4 tabs: 首页, 新闻, 阅读, 复盘
- Active state: accent color icon + label
- Inactive: muted icon + label

### GreetingCard
- Time-aware greeting (早安/午安/晚安)
- Current date display
- Night mode toggle button

### FeatureCard
- Icon + title + description layout
- Hover: lift effect
- Click: scale feedback
- Optional stats badge

### NewsCard
- Collapsible accordion
- Toggle for Chinese translation
- Source + read time metadata
- Expand/collapse animation

### ReadingView
- Story detail with progress
- Paragraph-based content
- Translation overlay toggle
- Progress bar

### ReflectionForm
- 4 category inputs (成就/感恩/成长/计划)
- Textarea with placeholder prompts
- Save/Clear actions
- History view

## Anti-patterns Avoided

- No gradient text
- No glassmorphism
- No badge/score gamification
- No continuous day counters
- No cartoon characters
