import { useState } from 'react';
import { ProblemDescription } from './components/ProblemDescription';
import { CodeEditor } from './components/CodeEditor';
import { TestResults } from './components/TestResults';
import { LanguageSelector } from './components/LanguageSelector';
import { TestCaseModal } from './components/TestCaseModal';
import { SubmitModal } from './components/SubmitModal';
import { ResizeHandle } from './components/ResizeHandle';
import { Play, Plus, Send } from 'lucide-react';
import { Resizable } from 're-resizable';

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  actualOutput?: string;
  passed?: boolean;
}

export interface Language {
  id: string;
  name: string;
}

const languages: Language[] = [
  { id: 'cpp', name: 'C++' },
  { id: 'csharp', name: 'C#' },
  { id: 'c', name: 'C' },
  { id: 'go', name: 'Go' },
  { id: 'java', name: 'Java' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'kotlin', name: 'Kotlin' },
  { id: 'python', name: 'Python3' },
  { id: 'ruby', name: 'Ruby' },
  { id: 'scala', name: 'Scala' },
  { id: 'swift', name: 'Swift' },
];

const languageIdMap: Record<string, number> = {
  cpp: 54,
  csharp: 51,
  c: 50,
  go: 60,
  java: 62,
  javascript: 63,
  kotlin: 78,
  python: 71,
  ruby: 72,
  scala: 81,
  swift: 83,
};

const defaultCode: Record<string, string> = {
  java: `class Solution {
    public long solution(String[] grid) {
        long answer = 0;
        return answer;
    }
}`,
  javascript: `function solution(grid) {
    let answer = 0;
    return answer;
}`,
  python: `def solution(grid):
    answer = 0
    return answer`,
  cpp: `#include <string>
#include <vector>

using namespace std;

long long solution(vector<string> grid) {
    long long answer = 0;
    return answer;
}`,
};

export default function App() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[4]); // Java
  const [code, setCode] = useState(defaultCode.java);
  const [testCases, setTestCases] = useState<TestCase[]>([
    {
      id: '1',
      input: '["#.###", "#..##", "..-..", ".-.-."]',
      expectedOutput: '12',
    },
    {
      id: '2',
      input: '["###...", "#..##", "##.##", "-.oM-", "######"]',
      expectedOutput: '15',
    },
    {
      id: '3',
      input: '["###########", "-.....-.-..", "###########"]',
      expectedOutput: '20',
    },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [hasRunTests, setHasRunTests] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [leftPanelWidth, setLeftPanelWidth] = useState(400);
  const [testResultsHeight, setTestResultsHeight] = useState(300);

  const handleLanguageChange = (language: Language) => {
    setSelectedLanguage(language);
    const langKey = language.id === 'python' ? 'python' : 
                    language.id === 'cpp' ? 'cpp' :
                    language.id === 'javascript' ? 'javascript' : 'java';
    setCode(defaultCode[langKey] || defaultCode.java);
  };

  const handleRunTests = () => {
    setIsRunning(true);
    
    // Simulate test execution
    setTimeout(() => {
      const updatedTestCases = testCases.map((testCase) => ({
        ...testCase,
        actualOutput: testCase.expectedOutput,
        passed: Math.random() > 0.3, // Random pass/fail for demo
      }));
      setTestCases(updatedTestCases);
      setHasRunTests(true);
      setIsRunning(false);
    }, 1500);
  };

  const handleSubmit = () => {
    setIsRunning(true);
    
    // First run the tests
    setTimeout(() => {
      const updatedTestCases = testCases.map((testCase) => ({
        ...testCase,
        actualOutput: testCase.expectedOutput,
        passed: Math.random() > 0.3,
      }));
      setTestCases(updatedTestCases);
      setHasRunTests(true);
      setIsRunning(false);
      
      // Then show submit modal
      setIsSubmitModalOpen(true);
    }, 1500);
  };

  const getSubmitData = () => {
    return {
      source_code: code,
      language_id: languageIdMap[selectedLanguage.id] || 62,
      stdin: testCases.map(tc => tc.input).join('\n'),
    };
  };

  const handleAddTestCase = (input: string, expectedOutput: string) => {
    const newTestCase: TestCase = {
      id: Date.now().toString(),
      input,
      expectedOutput,
    };
    setTestCases([...testCases, newTestCase]);
    setIsModalOpen(false);
  };

  const handleDeleteTestCase = (id: string) => {
    setTestCases(testCases.filter(tc => tc.id !== id));
  };

  return (
    <div className="h-screen flex flex-col bg-[#1e1e1e]">
      {/* Header */}
      <header className="bg-[#2d2d30] border-b border-[#3e3e42] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-white font-semibold">도서관 탈출</h1>
          <span className="text-gray-400 text-sm">난이도: 중</span>
        </div>
        <LanguageSelector
          languages={languages}
          selectedLanguage={selectedLanguage}
          onLanguageChange={handleLanguageChange}
        />
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Problem Description */}
        <Resizable
          size={{ width: leftPanelWidth, height: '100%' }}
          onResizeStop={(e, direction, ref, d) => {
            setLeftPanelWidth(leftPanelWidth + d.width);
          }}
          minWidth={300}
          maxWidth={800}
          enable={{
            top: false,
            right: true,
            bottom: false,
            left: false,
            topRight: false,
            bottomRight: false,
            bottomLeft: false,
            topLeft: false,
          }}
          handleComponent={{
            right: <ResizeHandle direction="vertical" />,
          }}
          className="overflow-auto"
        >
          <ProblemDescription />
        </Resizable>

        {/* Right Panel - Editor and Results */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Code Editor */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="bg-[#2d2d30] px-4 py-2 border-b border-[#3e3e42] flex items-center justify-between">
              <span className="text-gray-300 text-sm">Solution.{selectedLanguage.id === 'python' ? 'py' : selectedLanguage.id === 'javascript' ? 'js' : selectedLanguage.id === 'cpp' ? 'cpp' : 'java'}</span>
            </div>
            <CodeEditor
              code={code}
              language={selectedLanguage.id}
              onChange={setCode}
            />
          </div>

          {/* Action Buttons */}
          <div className="bg-[#2d2d30] px-4 py-3 border-t border-b border-[#3e3e42] flex items-center justify-between flex-shrink-0">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-[#3e3e42] rounded transition-colors"
            >
              <Plus className="w-4 h-4" />
              테스트 케이스 추가
            </button>
            <div className="flex gap-2">
              <button
                onClick={handleRunTests}
                disabled={isRunning}
                className="flex items-center gap-2 px-6 py-2 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-800 text-white rounded text-sm font-medium transition-colors"
              >
                <Play className="w-4 h-4" />
                {isRunning ? '실행 중...' : '코드 실행'}
              </button>
              <button
                onClick={handleSubmit}
                disabled={isRunning}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white rounded text-sm font-medium transition-colors"
              >
                <Send className="w-4 h-4" />
                {isRunning ? '제출 중...' : '제출 및 채점하기'}
              </button>
            </div>
          </div>

          {/* Test Results - Resizable */}
          <Resizable
            size={{ width: '100%', height: testResultsHeight }}
            onResizeStop={(e, direction, ref, d) => {
              setTestResultsHeight(testResultsHeight + d.height);
            }}
            minHeight={200}
            maxHeight={600}
            enable={{
              top: true,
              right: false,
              bottom: false,
              left: false,
              topRight: false,
              bottomRight: false,
              bottomLeft: false,
              topLeft: false,
            }}
            handleComponent={{
              top: <ResizeHandle direction="horizontal" />,
            }}
            className="flex-shrink-0"
          >
            <TestResults
              testCases={testCases}
              hasRunTests={hasRunTests}
            />
          </Resizable>
        </div>
      </div>

      {/* Test Case Modal */}
      {isModalOpen && (
        <TestCaseModal
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddTestCase}
        />
      )}

      {/* Submit Modal */}
      {isSubmitModalOpen && (
        <SubmitModal
          onClose={() => setIsSubmitModalOpen(false)}
          data={getSubmitData()}
        />
      )}
    </div>
  );
}