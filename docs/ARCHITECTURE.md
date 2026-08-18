# ARCHITECTURE.md

## Структура файлов и папок

```
vibe-coding-playground/
├── docs/
│   ├── PROJECT_OVERVIEW.md
│   ├── ARCHITECTURE.md
│   ├── TECH_STACK.md
│   └── CURRENT_STATUS.md
├── public/
│   ├── favicon.svg
│   └── og-image.png
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── AnimationsShowcase.tsx
│   │   │   ├── InteractivityShowcase.tsx
│   │   │   ├── VisualEffectsShowcase.tsx
│   │   │   └── ResponsiveShowcase.tsx
│   │   └── ui/
│   │       ├── GlassCard.tsx
│   │       ├── GradientButton.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── AnimatedCounter.tsx
│   │       └── DeviceFrame.tsx
│   ├── hooks/
│   │   ├── useTheme.ts
│   │   └── useScrollReveal.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

## Принцип организации
- `sections/` — по одному компоненту на блок из MVP-структуры. Каждый импортирует только то, что нужно ему; никаких общих "God-компонентов".
- `ui/` — переиспользуемые визуальные примитивы без бизнес-логики (стеклянная карточка, кнопка с градиентом и т.д.), которые могут использоваться в нескольких секциях.
- `layout/` — то, что окружает секции: шапка (если будет), футер, переключатель темы.
- `hooks/` — вынесенная логика (тема, scroll-reveal), чтобы секции оставались декларативными.

Такое разделение делает архитектуру масштабируемой: новый блок = новый файл в `sections/` + запись в `App.tsx`, без изменений в остальных компонентах.

## Компоненты

### `App.tsx`
Корневой компонент. Собирает секции в нужном порядке, оборачивает в `ThemeProvider`-контекст (через `useTheme`). Не содержит визуальной логики — только композиция.

### `layout/Header.tsx`
Минимальный фиксированный хедер (лого + переключатель темы). Может скрываться при скролле вниз и появляться при скролле вверх (демонстрация scroll-based интерактивности).

### `layout/ThemeToggle.tsx`
Кнопка-переключатель dark/light. Использует `useTheme`, анимирует иконку солнце/луна через Framer Motion (`AnimatePresence`).

### `layout/Footer.tsx`
Информация о проекте, ссылка на GitHub-репозиторий, CTA-кнопка на курс по вайбкодингу.

### `sections/Hero.tsx`
Полноэкранный первый блок. Анимированный градиентный фон (CSS-анимация или Framer Motion `animate` с бесконечным циклом), заголовок и подзаголовок появляются с задержкой (`staggerChildren`). Может включать лёгкий parallax-эффект на скролл.

### `sections/AnimationsShowcase.tsx`
Сетка карточек, которые появляются друг за другом при попадании в viewport (`whileInView` + `staggerChildren`). Карточки реагируют на hover (`whileHover={{ scale, y }}`). Каждая карточка подписана, какую именно технику анимации она иллюстрирует.

### `sections/InteractivityShowcase.tsx`
Набор интерактивных виджетов:
- кнопка, запускающая `canvas-confetti` по клику;
- кнопка с morph-анимацией формы/иконки при клике;
- кастомный слайдер с живым значением;
- переключатель (switch) с анимированным "ползунком".

### `sections/VisualEffectsShowcase.tsx`
Демонстрация glassmorphism (`GlassCard`), glow-эффектов (box-shadow с цветным blur), градиентных поверхностей и hover-переходов цвета (например, карточка меняет градиент по мере движения курсора — через CSS-переменные, обновляемые на `onMouseMove`).

### `sections/ResponsiveShowcase.tsx`
Блок с переключателем "desktop / tablet / mobile", который меняет ширину `DeviceFrame`-обёртки с анимацией через Framer Motion `layout`, показывая живую адаптацию контента внутри рамки.

### `ui/GlassCard.tsx`
Базовая стеклянная карточка: `backdrop-blur`, полупрозрачный фон, тонкая граница с градиентом. Принимает `children` и опциональный `glowColor`.

### `ui/GradientButton.tsx`
Кнопка с анимированным градиентным фоном и glow при hover. Используется в CTA и интерактивных демо.

### `ui/SectionHeading.tsx`
Единообразный заголовок секции с подписью ("Что демонстрирует этот блок"), чтобы визуальный язык секций был консистентным.

### `ui/AnimatedCounter.tsx`
Числовой счётчик, анимированно "докручивающийся" до целевого значения при появлении в viewport — небольшая доп. демонстрация для блока Interactivity или Hero.

### `ui/DeviceFrame.tsx`
Обёртка-рамка (desktop/tablet/mobile), внутри которой рендерится превью адаптивного контента для `ResponsiveShowcase`.

### `hooks/useTheme.ts`
Хранит текущую тему в состоянии + `localStorage`, применяет класс `dark`/`light` на `<html>`.

### `hooks/useScrollReveal.ts`
Обёртка над `Framer Motion` / `IntersectionObserver` для переиспользуемой логики "появиться при скролле" там, где `whileInView` недостаточно гибок.

## Рекомендации по организации кода
- Один компонент — один файл, без вложенных экспортов нескольких секций в одном файле.
- Общие анимационные варианты (`variants` для Framer Motion — fadeInUp, staggerContainer и т.д.) вынести в `lib/motion-variants.ts`, чтобы не дублировать объекты в каждой секции.
- Цветовые токены — только через Tailwind-конфиг и CSS-переменные (см. `TECH_STACK.md` и палитру ниже), не хардкодить hex-коды в компонентах.
- Каждая новая секция регистрируется в `App.tsx` одной строкой — это и есть проверка на "масштабируемость" архитектуры.

## Цветовая палитра

### Тёмная тема (основная)
| Токен | Значение | Назначение |
|---|---|---|
| `--bg` | `#0A0A0F` | Фон страницы |
| `--surface` | `#14141F` | Фон карточек/секций |
| `--surface-glass` | `rgba(255,255,255,0.06)` | Стеклянные карточки |
| `--text-primary` | `#F5F5F7` | Основной текст |
| `--text-secondary` | `#A1A1AA` | Второстепенный текст |
| `--accent-primary` | `#8B5CF6` | Фиолетовый неон — основной акцент |
| `--accent-secondary` | `#06B6D4` | Циан — вторичный акцент, градиенты |
| `--accent-tertiary` | `#EC4899` | Розовый — точечные акценты, glow |
| `--border` | `rgba(255,255,255,0.1)` | Тонкие границы карточек |

### Светлая тема (альтернативная)
| Токен | Значение | Назначение |
|---|---|---|
| `--bg` | `#FAFAFA` | Фон страницы |
| `--surface` | `#FFFFFF` | Фон карточек/секций |
| `--surface-glass` | `rgba(255,255,255,0.5)` | Стеклянные карточки |
| `--text-primary` | `#18181B` | Основной текст |
| `--text-secondary` | `#52525B` | Второстепенный текст |
| `--accent-primary` | `#7C3AED` | Фиолетовый — основной акцент |
| `--accent-secondary` | `#0891B2` | Циан — вторичный акцент |
| `--accent-tertiary` | `#DB2777` | Розовый — точечные акценты |
| `--border` | `rgba(0,0,0,0.08)` | Тонкие границы карточек |

Градиенты и glow строятся комбинацией `accent-primary → accent-secondary` (диагональные градиенты фонов Hero, обводки карточек) и `accent-tertiary` для точечных выделений (иконки, hover-состояния).
