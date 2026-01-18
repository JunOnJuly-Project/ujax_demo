import { CheckCircle, XCircle } from 'lucide-react';
import type { TestCase } from '../App';

interface TestResultsProps {
  testCases: TestCase[];
  hasRunTests: boolean;
}

export function TestResults({ testCases, hasRunTests }: TestResultsProps) {
  if (!hasRunTests) {
    return (
      <div className="h-[300px] bg-[#1e1e1e] flex items-center justify-center">
        <p className="text-gray-500 text-sm">
          실행 결과가 여기에 표시됩니다.
        </p>
      </div>
    );
  }

  const passedCount = testCases.filter(tc => tc.passed).length;
  const totalCount = testCases.length;

  return (
    <div className="h-[300px] bg-[#1e1e1e] overflow-auto">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">테스트 결과</h3>
          <span className={`text-sm font-medium ${passedCount === totalCount ? 'text-green-500' : 'text-red-500'}`}>
            {passedCount} / {totalCount} 통과
          </span>
        </div>

        <div className="space-y-3">
          {testCases.map((testCase, index) => (
            <div
              key={testCase.id}
              className="bg-[#2d2d30] rounded-lg border border-[#3e3e42] overflow-hidden"
            >
              <div className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {testCase.passed ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )}
                  <span className="text-white font-medium">테스트 {index + 1}</span>
                </div>
              </div>

              <div className="px-4 pb-3 space-y-2 text-sm">
                <div>
                  <span className="text-gray-400">입력:</span>
                  <div className="mt-1 bg-[#1e1e1e] p-2 rounded font-mono text-gray-300">
                    {testCase.input}
                  </div>
                </div>

                <div>
                  <span className="text-gray-400">기댓값:</span>
                  <div className="mt-1 bg-[#1e1e1e] p-2 rounded font-mono text-gray-300">
                    {testCase.expectedOutput}
                  </div>
                </div>

                {testCase.actualOutput && (
                  <div>
                    <span className="text-gray-400">실행 결과:</span>
                    <div className={`mt-1 p-2 rounded font-mono ${
                      testCase.passed ? 'bg-green-900/20 text-green-400' : 'bg-red-900/20 text-red-400'
                    }`}>
                      {testCase.actualOutput}
                    </div>
                  </div>
                )}

                {!testCase.passed && (
                  <div className="text-red-400 text-xs mt-2">
                    실행한 결괏값이 기댓값과 다릅니다.
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {passedCount === totalCount && (
          <div className="mt-4 p-4 bg-green-900/20 border border-green-700 rounded-lg">
            <p className="text-green-400 text-sm font-medium">
              테스트를 모두 통과했습니다!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}