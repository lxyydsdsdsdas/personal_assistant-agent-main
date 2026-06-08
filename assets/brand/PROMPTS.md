# 品牌资产 Prompts

## 2026-06-08

### favicon.ico

- 规格：16 / 32 / 48 / 64 / 128 / 256 多分辨率 ICO
- 工具模式：本地确定性绘制
- 最终设计：深空蓝底色，使用亮蓝与青色同心轨道环和电蓝核心，匹配当前 WebUI 的智能核心标记；小尺寸下保持高对比度，不包含文字、古风或像素元素。

### og-cover.png

- 规格：1200 × 630 PNG
- 工具模式：built-in imagegen + 本地确定性排版
- 最终 prompt：

```text
Use case: logo-brand
Asset type: Open Graph social sharing cover background for a local personal AI agent application
Primary request: Create a polished blue technology-style brand cover for “Personal Assistant Agent”, visually matching a futuristic space-station command interface.
Scene/backdrop: deep navy-to-royal-blue layered background with subtle horizontal interface bands, delicate orbital rings, faint technical grid marks, and restrained cyan glow.
Subject: a luminous intelligent-core emblem made of concentric circular rings and a bright electric-blue center, with a small stylized solar-system orbit motif extending across the composition.
Style/medium: clean premium digital brand artwork, modern sci-fi control interface, crisp vector-like geometry, smooth anti-aliased rendering, not pixel art.
Composition/framing: wide landscape composition; emblem and orbital system on the right half; calm negative space on the left for later title placement; balanced and readable at social-card size.
Lighting/mood: cool blue and cyan glow, confident, precise, intelligent, calm.
Color palette: #020b18, #061a38, #0b3265, #1687ff, #32d7ff, soft white-blue highlights.
Constraints: no text, no letters, no Chinese characters, no logos from existing companies, no watermark, no frame or decorative outer border, no red, no beige, no paper, no lanterns, no ancient Chinese motifs, no pixel art.
```

- 后处理：裁切为社交封面比例，并确定性加入 `PERSONAL ASSISTANT AGENT`、副标题与状态文字。
