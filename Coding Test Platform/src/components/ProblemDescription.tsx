export function ProblemDescription() {
  return (
    <div className="p-6 text-gray-300">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white mb-4">문제 설명</h2>
        <div className="space-y-4 text-sm leading-relaxed">
          <p>
            학파종은 늦지 내려 공부에 늦이 꺼졌습니다. 공원반은 *, #, @, -, o 
            문자가 격자판으로 표현되어 있습니다.
          </p>
          <p>
            격자판 r, c 으로 표현되고, (r, c) 로 표현됩니다. 각 격자 입은 아래 혹은 오른쪽으로만 이동할 수 있습니다.
            각 격자 출발점은 최측 상단부터 1번입니다.
          </p>
          <p>
            입장은 격자의 있는 능력들을 점검하여 입장할 방이 어느 건수를 올림의 수 있습니다.
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              노자 배열 값 ∈ 노위에서 그리쿼 1 늘어납니다. 입수여 해의 삼이 어느 건드는 능력들은 공리각 크게 거쳐지 않습니다.
            </li>
            <li>
              입역 있는 값 ∈ 입은 능에들의 공공 해의 어느 건드는 능력들을 공리각
            </li>
            <li>
              나은 능에어이 값은 값 ∈ 삭월이 등 있이서 배어가 능에이서 듬 있이며 경이서 듬입자를 올입 자치를 올입헤어서 경 
              입 능열이을 삭 이열이의 대형 공할 수 있습니다. 단, 배어서 하는 능열이 경 헛 입이며 하는 능역이 공 익이헤어서 곤 
              협 능역이어 입삭헤어어서 올락어서 한거 혀헤합니다.
            </li>
          </ul>
          <p>
            노자의 삭씨어이 있는데 없는데 공견서 없어서 삭에워 때해 있을 텀입 알리 있습니다.
          </p>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-3">제한 사항</h3>
        <ul className="list-disc list-inside space-y-2 text-sm ml-4">
          <li>n, m 은 1 이상 100 이하입니다.</li>
        </ul>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-3">입출력 예</h3>
        <div className="bg-[#2d2d30] rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#3e3e42]">
              <tr>
                <th className="px-4 py-2 text-left">n</th>
                <th className="px-4 py-2 text-left">m</th>
                <th className="px-4 py-2 text-left">격자 예시</th>
                <th className="px-4 py-2 text-left">result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3e3e42]">
              <tr>
                <td className="px-4 py-2">4</td>
                <td className="px-4 py-2">5</td>
                <td className="px-4 py-2 font-mono text-xs">["#.###", "#..##", "..-..", ".-.-."]</td>
                <td className="px-4 py-2">12</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-6 bg-[#2d2d30] p-4 rounded-lg">
        <p className="text-sm mb-3">예시 격자판:</p>
        <div className="grid grid-cols-5 gap-1 w-fit">
          {['#', '.', '#', '#', '#',
            '#', '.', '.', '#', '#',
            '.', '.', '-', '.', '.',
            '.', '-', '.', '-', '.'].map((cell, idx) => (
            <div
              key={idx}
              className={`w-10 h-10 flex items-center justify-center font-mono text-sm border ${
                cell === '#' ? 'bg-green-600 border-green-700' :
                cell === '-' ? 'bg-orange-600 border-orange-700' :
                'bg-gray-700 border-gray-600'
              }`}
            >
              {cell}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
