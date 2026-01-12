# Cistercian Numeral Generator

A React application that converts decimal numbers (1-9999) to their Cistercian numeral representation with SVG visualization and download functionality.

## Features

- ✅ React 19 with TypeScript
- ✅ Real-time input validation (1-9999 range)
- ✅ SVG visualization of Cistercian numerals
- ✅ Download generated SVG images
- ✅ Comprehensive test coverage (31 tests)
- ✅ Mutation testing with Stryker
- ✅ ESLint configuration

## Prerequisites

- Node.js 18+
- Yarn 4.12.0 (or npm/pnpm)

## Installation

```bash
yarn install
```

## Running the Project

### Development Server

Start the development server with hot module reloading:

```bash
yarn dev
```

The application will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:

```bash
yarn build
```

Output files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
yarn preview
```

## Testing

### Run Unit Tests

Execute all unit tests once:

```bash
yarn test
```

### Run Tests in Watch Mode

Automatically re-run tests when files change:

```bash
yarn test --watch
```

### Run Tests with Coverage

Run tests and generate coverage report:

```bash
yarn test --coverage
```

## Mutation Testing

Mutation testing checks the quality of your tests by introducing intentional code changes.

### Run Mutation Tests

```bash
yarn mutate
```

A detailed mutation report will be generated in `reports/mutation/mutation.html`

### View Mutation Report

Open the HTML report in your browser:

```bash
start reports/mutation/mutation.html
```

## Code Quality

### Linting

Check code quality with ESLint:

```bash
yarn lint
```

## Project Structure

```
src/
├── cistercian/              # Domain logic
│   ├── digitExtraction.ts   # Place value extraction
│   ├── digitMarks.ts        # Digit-to-mark mappings
│   └── numeralLayout.ts     # Layout constants
├── components/              # React components
│   ├── CistercianNumeral.tsx
│   ├── CistercianMarks.tsx
│   └── *.test.tsx
├── hooks/                   # Custom React hooks
│   ├── useNumeralValidation.ts
│   ├── useExportSvg.ts
│   └── *.test.ts
├── utils/                   # Utility functions
│   └── svgExport.ts
└── test/                    # Test configuration
    └── setup.ts
```

## Technology Stack

- **React** 19.2
- **TypeScript** 5.9
- **Vite** 7.2 (build tool)
- **Vitest** 4.0 (testing)
- **React Testing Library** 16.3
- **Stryker** 9.4 (mutation testing)
- **ESLint** 9.39
