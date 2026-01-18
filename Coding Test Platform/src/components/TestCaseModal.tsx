import { useState } from 'react';
import { X, Plus, Trash2, HelpCircle } from 'lucide-react';

interface TestCaseModalProps {
  onClose: () => void;
  onAdd: (input: string, expectedOutput: string) => void;
}

export function TestCaseModal({ onClose, onAdd }: TestCaseModalProps) {
  const [parameters, setParameters] = useState<string[]>(['']);
  const [returnValue, setReturnValue] = useState('');

  const handleAddParameter = () => {
    setParameters([...parameters, '']);
  };

  const handleRemoveParameter = (index: number) => {
    setParameters(parameters.filter((_, i) => i !== index));
  };

  const handleParameterChange = (index: number, value: string) => {
    const newParameters = [...parameters];
    newParameters[index] = value;
    setParameters(newParameters);
  };

  const handleSubmit = () => {
    const input = parameters.filter(p => p.trim()).join(', ');
    if (input && returnValue) {
      onAdd(input, returnValue);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-[800px] max-h-[90vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-gray-900">테스트 케이스 추가</h2>
            <HelpCircle className="w-4 h-4 text-gray-400" />
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Parameters Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-gray-700">
                  Parameters
                </label>
                <button
                  onClick={handleAddParameter}
                  className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                >
                  추가
                </button>
              </div>

              <div className="space-y-2">
                <div className="text-xs text-gray-500 mb-2">gridstring[]</div>
                {parameters.map((param, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={param}
                      onChange={(e) => handleParameterChange(index, e.target.value)}
                      placeholder="Input"
                      className="flex-1 px-3 py-2 bg-gray-100 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {parameters.length > 1 && (
                      <button
                        onClick={() => handleRemoveParameter(index)}
                        className="p-2 hover:bg-gray-100 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-gray-400" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Return Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Return
              </label>
              <div className="space-y-2">
                <div className="text-xs text-gray-500 mb-2">Return</div>
                <input
                  type="text"
                  value={returnValue}
                  onChange={(e) => setReturnValue(e.target.value)}
                  placeholder="Output"
                  className="w-full px-3 py-2 bg-gray-100 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Example Cases */}
          <div className="mt-6 space-y-2">
            <h3 className="text-sm font-medium text-gray-700">예시 테스트 케이스:</h3>
            <div className="space-y-2">
              {[
                { input: '["#.###", "#..##", "..-..", ".-.-."]', output: '12' },
                { input: '["###...", "#..##", "##.##", "-.oM-", "######"]', output: '15' },
                { input: '["###########", "-.....-.-..", "###########"]', output: '20' },
              ].map((example, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-3 rounded text-xs font-mono cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => {
                    setParameters([example.input]);
                    setReturnValue(example.output);
                  }}
                >
                  <div className="text-gray-600">입력: <span className="text-gray-900">{example.input}</span></div>
                  <div className="text-gray-600">출력: <span className="text-gray-900">{example.output}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
