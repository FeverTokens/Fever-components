import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeBlock } from './CodeBlock';

const meta: Meta<typeof CodeBlock> = {
  title: 'Components/CodeBlock',
  component: CodeBlock,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CodeBlock>;

// Basic Examples
export const Default: Story = {
  args: {
    code: 'npm install fever-components',
    language: 'bash',
    theme: 'dark',
  },
};

export const JavaScript: Story = {
  args: {
    code: `function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));`,
    language: 'javascript',
    theme: 'dark',
  },
};

export const TypeScript: Story = {
  args: {
    code: `interface User {
  id: number;
  name: string;
  email: string;
}

function getUser(id: number): Promise<User> {
  return fetch(\`/api/users/\${id}\`)
    .then(res => res.json());
}`,
    language: 'typescript',
    theme: 'dark',
  },
};

// Themes
export const DarkTheme: Story = {
  args: {
    code: `const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(3000);`,
    language: 'javascript',
    theme: 'dark',
  },
};

export const LightTheme: Story = {
  args: {
    code: `const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(3000);`,
    language: 'javascript',
    theme: 'light',
  },
};

export const TerminalTheme: Story = {
  args: {
    code: `$ npm install fever-components
$ npm run dev
Server running on http://localhost:3000`,
    language: 'bash',
    theme: 'terminal',
  },
};

// With Line Numbers
export const WithLineNumbers: Story = {
  args: {
    code: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(result); // 55`,
    language: 'javascript',
    theme: 'dark',
    showLineNumbers: true,
  },
};

// Different Languages
export const Python: Story = {
  args: {
    code: `def factorial(n):
    if n == 0:
        return 1
    else:
        return n * factorial(n - 1)

# Calculate factorial of 5
result = factorial(5)
print(f"Factorial: {result}")`,
    language: 'python',
    theme: 'dark',
  },
};

export const Go: Story = {
  args: {
    code: `package main

import "fmt"

func main() {
    message := "Hello, Go!"
    fmt.Println(message)
}`,
    language: 'go',
    theme: 'dark',
  },
};

export const Rust: Story = {
  args: {
    code: `fn main() {
    let numbers = vec![1, 2, 3, 4, 5];
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}`,
    language: 'rust',
    theme: 'dark',
  },
};

export const SQL: Story = {
  args: {
    code: `SELECT u.name, u.email, COUNT(o.id) as order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.status = 'active'
GROUP BY u.id, u.name, u.email
ORDER BY order_count DESC
LIMIT 10;`,
    language: 'sql',
    theme: 'dark',
  },
};

export const JSON: Story = {
  args: {
    code: `{
  "name": "fever-components",
  "version": "1.0.0",
  "description": "Modern React component library",
  "main": "index.js",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build"
  }
}`,
    language: 'json',
    theme: 'dark',
  },
};

export const ComplexJSON: Story = {
  args: {
    code: `[
  {
    "name": "RoleAdminChanged",
    "type": "event",
    "inputs": [
      {
        "name": "role",
        "type": "bytes32",
        "indexed": true,
        "internalType": "bytes32"
      },
      {
        "name": "previousAdminRole",
        "type": "bytes32",
        "indexed": true,
        "internalType": "bytes32"
      }
    ],
    "anonymous": false
  },
  {
    "name": "hasRole",
    "type": "function",
    "inputs": [
      {
        "name": "role",
        "type": "bytes32",
        "internalType": "bytes32"
      },
      {
        "name": "account",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  }
]`,
    language: 'json',
    theme: 'dark',
    showLineNumbers: true,
  },
};

// Without Copy Button
export const WithoutCopy: Story = {
  args: {
    code: 'npm install fever-components',
    language: 'bash',
    theme: 'dark',
    showCopy: false,
  },
};

// Long Code
export const LongCode: Story = {
  args: {
    code: `import React, { useState, useEffect } from 'react';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

export const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    // Load todos from localStorage
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  const addTodo = () => {
    if (input.trim()) {
      const newTodo: TodoItem = {
        id: Date.now(),
        text: input,
        completed: false,
      };
      const updatedTodos = [...todos, newTodo];
      setTodos(updatedTodos);
      localStorage.setItem('todos', JSON.stringify(updatedTodos));
      setInput('');
    }
  };

  const toggleTodo = (id: number) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
  };

  return (
    <div>
      <h1>My Todo List</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && addTodo()}
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} onClick={() => toggleTodo(todo.id)}>
            {todo.completed ? '✓ ' : ''}{todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
};`,
    language: 'tsx',
    theme: 'dark',
    showLineNumbers: true,
  },
};

// All Themes Comparison
export const AllThemes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '600px' }}>
      <div>
        <h4 style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Dark Theme</h4>
        <CodeBlock
          code={`const message = "Hello, World!";
console.log(message);`}
          language="javascript"
          theme="dark"
        />
      </div>
      <div>
        <h4 style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Light Theme</h4>
        <CodeBlock
          code={`const message = "Hello, World!";
console.log(message);`}
          language="javascript"
          theme="light"
        />
      </div>
      <div>
        <h4 style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Terminal Theme</h4>
        <CodeBlock
          code={`$ echo "Hello, World!"
Hello, World!`}
          language="bash"
          theme="terminal"
        />
      </div>
    </div>
  ),
};

// Real-World Example: Installation Guide
export const InstallationGuide: Story = {
  render: () => (
    <div style={{ width: '700px', padding: '24px', background: '#fafafa', borderRadius: '12px' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '700' }}>Installation</h3>
      <CodeBlock
        code="npm install fever-components"
        language="bash"
        theme="terminal"
      />
      <p style={{ margin: '16px 0', fontSize: '14px', color: '#666' }}>
        Or using yarn:
      </p>
      <CodeBlock
        code="yarn add fever-components"
        language="bash"
        theme="terminal"
      />
    </div>
  ),
};

// Real-World Example: API Documentation
export const APIDocumentation: Story = {
  render: () => (
    <div style={{ width: '700px', padding: '24px', background: '#fafafa', borderRadius: '12px' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '700' }}>API Usage</h3>
      <CodeBlock
        code={`import { Button } from 'fever-components';

function App() {
  return (
    <Button
      variant="primary"
      size="lg"
      onClick={() => console.log('Clicked!')}
    >
      Click Me
    </Button>
  );
}`}
        language="tsx"
        theme="dark"
        showLineNumbers={true}
      />
    </div>
  ),
};
