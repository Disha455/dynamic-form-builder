# Schema-Driven Dynamic Form Builder

This project implements a **schema-first dynamic form engine** using **React, TypeScript, Tailwind CSS, and Storybook**, built entirely from scratch without using any form libraries or pre-built UI component libraries.

The goal of the assignment is to demonstrate clean architecture, deterministic logic, accessibility compliance, and maintainable code while adhering strictly to the provided constraints.

---

## 🚀 Tech Stack

- **React 18**
- **TypeScript (strict mode enabled)**
- **Vite**
- **Tailwind CSS (utility-first styling)**
- **Storybook (component development & documentation)**

### Explicitly NOT used
- Form libraries (Formik, React Hook Form, etc.)
- UI / component libraries (MUI, Radix, Chakra, Headless UI, shadcn, etc.)
- Schema renderers
- AI-generated component builders

---

## 🧠 Architecture Overview

The form engine is **schema-driven**, meaning the UI is rendered purely based on a TypeScript schema rather than hardcoded JSX.

### Core concepts:
- **Schema** defines fields, validation rules, and conditional logic
- **Renderer** converts schema → UI
- **State management** is implemented manually using React state
- **Validation** is deterministic and schema-based
- **Accessibility** is handled explicitly

---

## 📁 Project Structure

src/
├─ schema/ # Schema definitions and examples
├─ form-engine/ # Core rendering, validation, autosave logic
├─ hooks/ # Custom hooks (no external state libraries)
├─ stories/ # Storybook stories
├─ App.tsx

---

## 🧩 Features Implemented

### ✅ Schema-Driven Rendering
- Fields are rendered dynamically based on a TypeScript schema
- Easily extensible for new field types

### ✅ Conditional Logic
- Fields can declare dependencies using `showIf`
- Visibility is resolved deterministically at render time

### ✅ Validation Pipeline
- Required-field validation implemented manually
- Errors are tied to schema rules
- No hidden required fields

### ✅ Autosave & Resume
- Form state (values + errors) is automatically saved to `localStorage`
- State is restored on reload without server dependency

### ✅ Accessibility (a11y)
- Proper `label` ↔ `input` associations
- Keyboard-only completion of all flows
- `aria-invalid`, `aria-describedby`, and `role="alert"` for errors
- Accessibility verified using Storybook a11y addon

### ✅ Storybook
- All components demonstrated via Storybook
- Includes realistic interaction scenarios
- No “happy-path only” demos

---

## ♿ Accessibility Notes

Accessibility is treated as a **first-class requirement**, not an afterthought.

- All inputs are keyboard accessible
- Focus states are visible
- Validation errors are announced to screen readers
- Conditional fields do not trap focus

---

## 🧪 Testing & Tooling Notes

- Storybook is used for interactive and accessibility validation
- Storybook interaction / visual tests requiring Playwright were intentionally **not enabled** to avoid introducing tooling outside the required stack
- Component behavior is validated via deterministic logic, manual interaction, and a11y checks

---

## ▶️ Running the Project Locally

```bash
npm install
npm run dev

npm run storybook

📌 Design Decisions

Manual form state instead of libraries to maintain full control and explainability

Type-only imports enforced due to strict TypeScript configuration

No experimental tooling to ensure deterministic and stable behavior

Simple abstractions favored over over-engineering

📎 Submission Links

GitHub Repository: (https://github.com/Disha455/dynamic-form-builder)

Storybook Preview: (https://69874701e86c7557807d07c4-sysrkhehup.chromatic.com/?path=/story/form-builder-formrenderer--basic)

🙏 Notes

This project focuses on correctness, clarity, and maintainability rather than visual complexity.
Every piece of logic in the codebase is intentionally written and explainable.

Thank you for reviewing!