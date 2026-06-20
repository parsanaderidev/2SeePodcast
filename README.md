# 2See Podcast

> Premium podcast discovery and listening platform.

A modern podcast platform built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Features episode cataloging with topic filtering, timestamp highlights, cross-entity search, a persistent audio player with localStorage progress tracking, and an animated dark-themed UI powered by Framer Motion.

## Tech Stack

| | |
|---|---|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript 5 (strict) |
| **UI** | React 19 |
| **Styling** | Tailwind CSS v4 |
| **Animation** | Framer Motion |
| **Fonts** | Onest, JetBrains Mono |
| **Icons** | React Icons |

## Routes

| Route | Description |
|---|---|
| `/` | Home — hero player, continue listening, featured episodes |
| `/episodes` | Full episode catalog with filters |
| `/episodes/[slug]` | Episode detail with inline player |
| `/topics` | Browse all topics |
| `/topics/[slug]` | Topic detail with filtered episodes |
| `/highlights` | All timestamped highlight quotes |
| `/search` | Global cross-entity search (Ctrl+K) |
| `/about` | About the podcast, hosts, and process |

## Getting Started

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
bun run build
bun run start
```
