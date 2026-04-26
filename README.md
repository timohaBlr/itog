# Itog

Проект на основе Vite, React, Redux Toolkit, TypeScript и Tailwind CSS.

## Технологии

- **Vite** - быстрый сборщик
- **React 19** - библиотека пользовательского интерфейса
- **Redux Toolkit** - управление состоянием
- **TypeScript** - типизация JavaScript
- **Tailwind CSS** - утилитарный CSS фреймворк
- **ESLint** - линтер для кода

## Установка и запуск

### Установка зависимостей

```bash
pnpm install
```

### Запуск в режиме разработки

```bash
pnpm run dev
```

Откройте [http://localhost:5173](http://localhost:5173) для просмотра в браузере.

### Сборка для production

```bash
pnpm run build
```

### Проверка кода

```bash
pnpm run lint
```

### Предпросмотр собранного проекта

```bash
pnpm run preview
```

## Структура проекта

```
src/
├── main.tsx           # Точка входа приложения
├── App.tsx            # Главный компонент
├── App.css            # Стили главного компонента
├── index.css          # Глобальные стили
└── store/             # Redux store
    ├── store.ts       # Конфигурация store
    └── slices/        # Redux slices
        └── counterSlice.ts
```

## Развертывание

Проект готов к развертыванию на различных платформах. Используйте `pnpm run build` для создания оптимизированной сборки.

