# Project Guidelines & Agent Rules
**Project**: Vintage Snowmobile Magazine Digital Platform Modernization

## 1. Project Overview
We are building a comprehensive digital platform for the Vintage Snowmobile Magazine. The system handles subscriptions, e-commerce, advertising, and administrative tasks.

## 2. Technology Stack & Constraints
- **Framework**: Next.js (App Router)
- **Language**: TypeScript / JavaScript
- **Styling**: **Vanilla CSS** (No Tailwind, no Bootstrap). Reference `globals.css` and CSS Modules.
    - Use CSS Variables for theming.
    - Focus on responsive, premium design.
- **Database**: PostgreSQL
- **State Management**: React Context / Hooks (keep it simple).

## 3. Coding Standards

### General
- **Clean Code**: Write self-documenting code with clear variable/function names.
- **Comments**: Comment complex logic, but avoid redundant comments.
- **Files**: Use `kebab-case` for file names (e.g., `user-profile.tsx`, `subscription-card.css`).
- **Exports**: Use Named Exports for components.

### HTML/CSS (The "Premium" Look)
- **Semantic HTML**: Use `<header>`, `<main>`, `<article>`, `<footer>`, etc.
- **Design**:
    - Avoid changing default browser styles without a reset.
    - Use smooth transitions (`transition: all 0.3s ease`).
    - Pay attention to spacing (whitespace is luxury).
    - Ensure accessibility (ARIA labels, proper contrast).

### React / Next.js
- **Server Components**: Use Server Components by default. Use `"use client"` only when interaction is needed (hooks, event listeners).
- **Data Fetching**: Fetch data on the server when possible.

## 4. Agent Rules (For AI Assistants)
1.  **Aesthetics First**: The user expects a "WOW" factor. Do not produce generic Bootstrap-like UIs. Think "High-End Automotive Magazine".
2.  **No Placeholders**: Functional prototypes should use generated images or real logic where possible.
3.  **Step-by-Step**: When implementing features, verify each step (e.g., "Page loads", "Button clicks", "Data saves").
4.  **Security**: Always validate user inputs. Secure API routes.

## 5. Workflow
1.  **Plan**: Check `task.md` and `implementation_plan.md`.
2.  **Edit**: Make changes.
3.  **Verify**: Run the dev server and test.
4.  **Update**: Update `task.md` status.
