# Agent instructions

## Scope

This repository contains a personal portfolio website for Software Engineering TSIS #01.

The website must:
- Present the student's education, skills, coursework, projects, activities, and future plans.
- Support Kazakh, Russian, and English.
- Work correctly on desktop and mobile devices.
- Follow the requirements documented in `docs/01_requirements.md`.
- Protect personal information and use only truthful content.

The website is a personal portfolio. Do not add unnecessary features such as authentication, databases, or online booking systems unless they are explicitly required.

## Commands

Use the commands defined in the project configuration.

Before running commands, inspect the available configuration files.

Typical commands may include:

- Install dependencies: `npm install`
- Start development server: `npm run dev`
- Run tests: `npm test`
- Build the website: `npm run build`
- Run linting: `npm run lint`

Do not assume a command exists. Check `package.json` first and report if a command is unavailable.

## Conventions

- Use clear and readable code.
- Keep components small and focused.
- Use semantic HTML elements.
- Use meaningful names for variables, functions, and components.
- Keep website content separate from presentation where practical.
- Avoid unnecessary dependencies.
- Do not remove existing project files without a reason.
- Do not invent personal information, achievements, certificates, or projects.
- Use accessible labels and meaningful image alt text.
- Keep language translations consistent.
- Preserve the required `data-testid` and `data-section` attributes.
- Explain significant changes before making them.
- Prefer simple solutions that the student can understand and explain.

## Acceptance criteria

- The website supports Kazakh, Russian, and English.
- Language buttons are available on every main page.
- Switching language updates the page content and the HTML `lang` attribute.
- Required content sections are present.
- The website is responsive and has no horizontal scrolling at 375 px width.
- Every image has meaningful alt text.
- The website has a meaningful page title, UTF-8 charset, and viewport meta tag.
- Essential links work and no required assets are missing.
- The website and public assets use HTTPS.
- No passwords, tokens, private documents, or unnecessary personal data are included.
- Requirements and acceptance criteria are documented and tested.
- The student can explain the code and design decisions.

> Public repository: never commit secrets or private data. All hosting platforms, URLs, and assets must use HTTPS.