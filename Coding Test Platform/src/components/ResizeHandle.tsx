interface ResizeHandleProps {
  direction: 'vertical' | 'horizontal';
}

export function ResizeHandle({ direction }: ResizeHandleProps) {
  if (direction === 'vertical') {
    return (
      <div className="w-1 h-full bg-[#3e3e42] hover:bg-blue-500 transition-colors flex items-center justify-center cursor-col-resize">
        <div className="flex flex-col gap-1">
          <div className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
          <div className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
          <div className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
          <div className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
          <div className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-1 w-full bg-[#3e3e42] hover:bg-blue-500 transition-colors flex items-center justify-center cursor-row-resize">
      <div className="flex gap-1">
        <div className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
        <div className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
        <div className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
        <div className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
        <div className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
      </div>
    </div>
  );
}
