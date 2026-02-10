"use client";

import React, { useState, useMemo } from 'react';
import { Check, Clipboard } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Button } from './Button';

// Language-based accent colors (inspired by popular syntax themes)
const languageColors: Record<string, { light: string; dark: string }> = {
  javascript: { light: '#f7df1e', dark: '#f7df1e' }, // JS Yellow
  typescript: { light: '#3178c6', dark: '#3178c6' }, // TS Blue
  python: { light: '#3776ab', dark: '#4b8bbe' }, // Python Blue
  java: { light: '#b07219', dark: '#b07219' }, // Java Orange
  cpp: { light: '#00599c', dark: '#00599c' }, // C++ Blue
  csharp: { light: '#178600', dark: '#68bc00' }, // C# Green
  go: { light: '#00add8', dark: '#00add8' }, // Go Cyan
  rust: { light: '#ce422b', dark: '#ce422b' }, // Rust Orange-Red
  php: { light: '#4f5d95', dark: '#4f5d95' }, // PHP Purple
  ruby: { light: '#cc342d', dark: '#cc342d' }, // Ruby Red
  swift: { light: '#f05138', dark: '#f05138' }, // Swift Orange
  kotlin: { light: '#7f52ff', dark: '#7f52ff' }, // Kotlin Purple
  bash: { light: '#89e051', dark: '#89e051' }, // Bash Green
  shell: { light: '#89e051', dark: '#89e051' }, // Shell Green
  sql: { light: '#e38c00', dark: '#e38c00' }, // SQL Orange
  json: { light: '#555555', dark: '#999999' }, // JSON Gray
  html: { light: '#e34c26', dark: '#e34c26' }, // HTML Orange
  css: { light: '#563d7c', dark: '#563d7c' }, // CSS Purple
  scss: { light: '#c6538c', dark: '#c6538c' }, // SCSS Pink
  yaml: { light: '#cb171e', dark: '#cb171e' }, // YAML Red
  markdown: { light: '#083fa1', dark: '#083fa1' }, // Markdown Blue
  tsx: { light: '#3178c6', dark: '#3178c6' }, // TSX Blue
  jsx: { light: '#f7df1e', dark: '#f7df1e' }, // JSX Yellow
  default: { light: '#6b7280', dark: '#9ca3af' }, // Gray
};

// Simple syntax highlighting - color patterns for common tokens
const highlightCode = (code: string, language: string, isDark: boolean) => {
  const langLower = language.toLowerCase();

  // Color schemes for dark and light themes
  const colors = isDark ? {
    keyword: '#c586c0',      // Purple
    string: '#ce9178',       // Orange
    comment: '#6a9955',      // Green
    function: '#dcdcaa',     // Yellow
    number: '#b5cea8',       // Light green
    operator: '#d4d4d4',     // White
    variable: '#9cdcfe',     // Light blue
    type: '#4ec9b0',         // Cyan
    property: '#9cdcfe',     // Light blue
  } : {
    keyword: '#af00db',      // Purple
    string: '#a31515',       // Red
    comment: '#008000',      // Green
    function: '#795e26',     // Brown
    number: '#098658',       // Green
    operator: '#000000',     // Black
    variable: '#001080',     // Blue
    type: '#267f99',         // Teal
    property: '#001080',     // Blue
  };

  // Common keywords across languages
  const keywords = [
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do',
    'switch', 'case', 'break', 'continue', 'try', 'catch', 'throw', 'new', 'class',
    'extends', 'import', 'export', 'from', 'default', 'async', 'await', 'interface',
    'type', 'enum', 'public', 'private', 'protected', 'static', 'void', 'string',
    'number', 'boolean', 'any', 'null', 'undefined', 'true', 'false', 'this', 'super',
    'def', 'print', 'return', 'import', 'from', 'as', 'with', 'pass', 'lambda',
    'SELECT', 'FROM', 'WHERE', 'INSERT', 'UPDATE', 'DELETE', 'JOIN', 'ON', 'GROUP BY',
    'ORDER BY', 'HAVING', 'CREATE', 'TABLE', 'INDEX', 'VIEW', 'func', 'package',
    'struct', 'fn', 'impl', 'trait', 'mut', 'pub', 'use', 'mod'
  ];

  // Escape HTML entities to prevent injection and display issues
  const escapedCode = code.replace(/[&<>]/g, (char) => {
    switch (char) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      default: return char;
    }
  });

  // For JSON, use simpler highlighting
  if (langLower === 'json') {
    return escapedCode
      .replace(/("(?:[^"\\]|\\.)*")\s*:/g, `<span style="color: ${colors.property}">$1</span>:`)
      .replace(/:\s*("(?:[^"\\]|\\.)*")/g, `: <span style="color: ${colors.string}">$1</span>`)
      .replace(/:\s*(\d+\.?\d*)/g, `: <span style="color: ${colors.number}">$1</span>`)
      .replace(/:\s*(true|false|null)/g, `: <span style="color: ${colors.keyword}; font-weight: 600">$1</span>`);
  }

  // For bash/shell, minimal highlighting to avoid breaking quoted strings
  if (langLower === 'bash' || langLower === 'shell' || langLower === 'sh') {
    return escapedCode
      .replace(/#.*$/gm, (match) => `<span style="color: ${colors.comment}">${match}</span>`)
      .replace(/\b(\d+)\b/g, (match) => `<span style="color: ${colors.number}">${match}</span>`);
  }

  let highlighted = escapedCode;

  // Create a marker system to protect already-highlighted content
  const markers: string[] = [];
  let markerIndex = 0;

  // Step 1: Protect and highlight strings first (highest priority)
  highlighted = highlighted.replace(/(['"`])(?:(?=(\\?))\2.)*?\1/g, (match) => {
    const marker = `__MARKER_${markerIndex++}__`;
    markers.push(`<span style="color: ${colors.string}">${match}</span>`);
    return marker;
  });

  // Step 2: Protect and highlight comments
  highlighted = highlighted.replace(/(\/\/.*$|\/\*[\s\S]*?\*\/|#.*$|<!--[\s\S]*?-->)/gm, (match) => {
    const marker = `__MARKER_${markerIndex++}__`;
    markers.push(`<span style="color: ${colors.comment}">${match}</span>`);
    return marker;
  });

  // Step 3: Highlight numbers (only in unprotected areas)
  highlighted = highlighted.replace(/\b(\d+\.?\d*)\b/g, (match) => {
    return `<span style="color: ${colors.number}">${match}</span>`;
  });

  // Step 4: Highlight keywords (only in unprotected areas)
  keywords.forEach(keyword => {
    const regex = new RegExp(`\\b(${keyword})\\b`, 'gi');
    highlighted = highlighted.replace(regex, (match) => {
      return `<span style="color: ${colors.keyword}; font-weight: 600">${match}</span>`;
    });
  });

  // Step 5: Highlight function calls (only in unprotected areas)
  highlighted = highlighted.replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g, (_match, funcName) => {
    return `<span style="color: ${colors.function}">${funcName}</span>(`;
  });

  // Step 6: Restore all protected/highlighted content
  markers.forEach((content, index) => {
    highlighted = highlighted.replace(`__MARKER_${index}__`, content);
  });

  return highlighted;
};

const codeBlockStyles = cva(
  'relative group rounded-3xl overflow-hidden transition-all duration-200 w-full min-w-0',
  {
    variants: {
      theme: {
        dark: 'bg-[#1e1e1e] border border-[#3e3e3e]', // VS Code Dark inspired
        light: 'bg-[#fafafa] border border-[#e1e4e8]', // GitHub Light inspired
        terminal: 'bg-black border border-gray-800 shadow-2xl', // Terminal/Bash style (homepage)
      },
    },
    defaultVariants: {
      theme: 'dark',
    }
  }
);

export interface CodeBlockProps extends VariantProps<typeof codeBlockStyles> {
  /** The code content to display */
  code: string;
  /** Programming language for syntax highlighting hint */
  language?: string;
  /** Show copy to clipboard button */
  showCopy?: boolean;
  /** Show line numbers */
  showLineNumbers?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Callback when code is copied */
  onCopy?: () => void;
}

/**
 * CodeBlock Component
 *
 * Modern code block with dark/light themes and language-based color accents.
 * Follows best practices from GitHub, VS Code, and modern design systems.
 *
 * @example
 * ```tsx
 * <CodeBlock
 *   code="npm install fever-cli"
 *   language="bash"
 *   theme="dark"
 *   showLineNumbers={true}
 * />
 * ```
 */
export function CodeBlock({
  code,
  language = 'bash',
  showCopy = true,
  showLineNumbers = false,
  theme = 'dark',
  className,
  onCopy
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      onCopy?.();
    } catch {
      // Clipboard write failed silently (e.g., permissions denied)
    }
  };

  // Get language-specific accent color
  const langLower = language.toLowerCase();
  const accentColor = languageColors[langLower] || languageColors.default;
  const currentAccent = theme === 'dark' ? accentColor.dark : accentColor.light;

  // Split code into lines for line numbers
  const lines = code.split('\n');

  // Theme-specific colors
  const isTerminal = theme === 'terminal';
  const isDark = theme === 'dark' || isTerminal;

  const colors = isTerminal ? {
    headerBg: '#000000',
    headerText: '#d4d4d4',
    headerBorder: '#1f2937',
    codeBg: '#000000',
    codeText: '#d4d4d4',
    lineNumberBg: '#0a0a0a',
    lineNumberText: '#6b7280',
    copyButtonBg: 'rgba(255, 255, 255, 0.05)',
    copyButtonHover: 'rgba(255, 255, 255, 0.1)',
    copyButtonText: '#d4d4d4',
  } : isDark ? {
    headerBg: '#2d2d2d',
    headerText: '#d4d4d4',
    headerBorder: '#3e3e3e',
    codeBg: '#1e1e1e',
    codeText: '#d4d4d4',
    lineNumberBg: '#252526',
    lineNumberText: '#858585',
    copyButtonBg: 'rgba(255, 255, 255, 0.05)',
    copyButtonHover: 'rgba(255, 255, 255, 0.1)',
    copyButtonText: '#d4d4d4',
  } : {
    headerBg: '#f6f8fa',
    headerText: '#57606a',
    headerBorder: '#d0d7de',
    codeBg: '#fafafa',
    codeText: '#24292f',
    lineNumberBg: '#f0f0f0',
    lineNumberText: '#57606a',
    copyButtonBg: 'rgba(0, 0, 0, 0.03)',
    copyButtonHover: 'rgba(0, 0, 0, 0.06)',
    copyButtonText: '#24292f',
  };

  // Highlight the code (skip for terminal theme)
  const highlightedCode = useMemo(
    () => isTerminal ? code : highlightCode(code, language, isDark),
    [code, language, isDark, isTerminal]
  );

  return (
    <div className={codeBlockStyles({ theme, className })}>
      {/* Header with language badge and copy button */}
      <div
        className="flex items-center justify-between px-4 py-2.5"
        style={{
          backgroundColor: colors.headerBg,
          borderBottom: `1px solid ${colors.headerBorder}`,
        }}
      >
        {/* Language badge or terminal dots */}
        {isTerminal ? (
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[var(--fever-primary)]"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: currentAccent }}
              aria-hidden="true"
            />
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: colors.headerText }}
            >
              {language}
            </span>
          </div>
        )}

        {/* Copy button using Fever Button component */}
        {showCopy && (
          <Button
            variant={copied ? "primary" : "secondary"}
            size="sm"
            onClick={copyToClipboard}
            className="h-8 px-3 text-xs transition-all duration-200 hover:scale-105"
            aria-label={copied ? 'Copied to clipboard' : 'Copy code to clipboard'}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Copied!</span>
              </>
            ) : (
              <>
                <Clipboard className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </Button>
        )}
      </div>

      {/* Code content */}
      <div className="flex overflow-hidden min-w-0 w-full" style={{ backgroundColor: colors.codeBg }}>
        {/* Line numbers */}
        {showLineNumbers && (
          <div
            className="flex-shrink-0 py-4 px-4 text-xs font-mono text-right select-none"
            style={{
              backgroundColor: colors.lineNumberBg,
              color: colors.lineNumberText,
              borderRight: `1px solid ${colors.headerBorder}`,
            }}
          >
            {lines.map((_, i) => (
              <div key={i} className="leading-6">
                {i + 1}
              </div>
            ))}
          </div>
        )}

        {/* Code */}
        <pre
          className="flex-1 p-3 sm:p-4 font-mono text-xs sm:text-sm overflow-x-auto scroll-smooth scrollbar-hide -webkit-overflow-scrolling-touch"
          style={{
            color: colors.codeText,
            lineHeight: '1.5rem',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {isTerminal ? (
            <code style={{ color: colors.codeText, display: 'block', minWidth: 'max-content' }}>{code}</code>
          ) : (
            <code style={{ display: 'block', minWidth: 'max-content' }} dangerouslySetInnerHTML={{ __html: highlightedCode }} />
          )}
        </pre>
      </div>
    </div>
  );
}

CodeBlock.displayName = 'CodeBlock';
