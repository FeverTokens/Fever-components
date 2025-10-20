# 🚀 Quick Installation Guide

## Copy & Paste Installation

### Step 1: Copy the Library
```bash
# Copy fever-components folder to your project root
cp -r fever-components /path/to/your/project/
```

### Step 2: Install Dependencies
```bash
# Required dependencies
npm install class-variance-authority clsx lucide-react

# If using TypeScript (recommended)
npm install -D @types/react @types/react-dom typescript
```

### Step 3: Import CSS
```tsx
// In your main App.tsx or layout file (REQUIRED)
import './fever-components/src/styles/base.css';
```

### Step 4: Import Components
```tsx
// Import any components you need
import { Button, Input, Modal, Card } from './fever-components/src';

// Or import everything
import * as Fever from './fever-components/src';
```

## ✅ Verification

Test your installation:

```tsx
import './fever-components/src/styles/base.css';
import { Button } from './fever-components/src';

function TestComponent() {
  return (
    <Button variant="primary" onClick={() => alert('It works!')}>
      Test Fever Components
    </Button>
  );
}
```

## 🔧 Troubleshooting

### CSS Not Loading?
- Ensure you imported `base.css` in your main app file
- Check that the path to `fever-components` is correct

### TypeScript Errors?
- Install TypeScript dependencies: `npm install -D typescript @types/react @types/react-dom`
- Ensure your tsconfig.json includes the fever-components folder

### Components Not Found?
- Verify the import path matches your folder structure
- Check that `fever-components/src/index.ts` exists

## 📁 Your Project Structure Should Look Like:

```
your-project/
├── src/
│   ├── App.tsx              # Import base.css here
│   ├── components/
│   └── ...
├── fever-components/        # The copied library
│   ├── src/
│   ├── docs/
│   └── package.json
├── package.json
└── ...
```

## 🎯 Next Steps

1. **Explore Components**: Check out `fever-components/docs/README.md`
2. **See Examples**: Review `fever-components/docs/API.md`
3. **Customize**: Read `fever-components/docs/INTEGRATION.md`

That's it! Your Fever Component Library is ready to use. 🔥