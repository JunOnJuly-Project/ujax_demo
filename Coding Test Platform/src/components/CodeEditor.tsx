import Editor from '@monaco-editor/react';

interface CodeEditorProps {
  code: string;
  language: string;
  onChange: (value: string) => void;
}

const languageMap: Record<string, string> = {
  cpp: 'cpp',
  csharp: 'csharp',
  c: 'c',
  go: 'go',
  java: 'java',
  javascript: 'javascript',
  kotlin: 'kotlin',
  python: 'python',
  ruby: 'ruby',
  scala: 'scala',
  swift: 'swift',
};

export function CodeEditor({ code, language, onChange }: CodeEditorProps) {
  return (
    <div className="flex-1 overflow-hidden">
      <Editor
        height="100%"
        language={languageMap[language] || 'java'}
        value={code}
        onChange={(value) => onChange(value || '')}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          wordWrap: 'off',
        }}
      />
    </div>
  );
}
