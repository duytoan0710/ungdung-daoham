import React, { useState, useMemo, useEffect, FC } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot, Label } from 'recharts';
import { CloseIcon } from '../icons';

const functions = {
  polynomial: {
    label: 'y = 0.1x³ - 0.8x² + 1.5x + 2',
    func: (x: number) => 0.1 * Math.pow(x, 3) - 0.8 * Math.pow(x, 2) + 1.5 * x + 2,
    derivative: (x: number) => 0.3 * Math.pow(x, 2) - 1.6 * x + 1.5,
    domain: [-2, 10],
    range: [-5, 10],
    step: 0.1,
  },
  sine: {
    label: 'y = sin(x)',
    func: (x: number) => Math.sin(x),
    derivative: (x: number) => Math.cos(x),
    domain: [-8, 8],
    range: [-2, 2],
    step: 0.1,
  },
  cosine: {
    label: 'y = 4cos(0.5x)',
    func: (x: number) => 4 * Math.cos(0.5 * x),
    derivative: (x: number) => -2 * Math.sin(0.5 * x),
    domain: [-8, 8],
    range: [-5, 5],
    step: 0.1,
  }
};

type FunctionKey = keyof typeof functions;

const CustomTooltip: FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 border border-slate-300 rounded shadow-lg">
        <p className="font-bold">{`x = ${label.toFixed(2)}`}</p>
        <p className="text-blue-600">{`y = ${payload[0].value.toFixed(2)}`}</p>
      </div>
    );
  }
  return null;
};

const TangentLineExperiment: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [selectedFuncKey, setSelectedFuncKey] = useState<FunctionKey>('polynomial');
  const [xValue, setXValue] = useState(2);

  const selectedFunction = functions[selectedFuncKey];

  useEffect(() => {
    // Reset xValue to be in the middle of the new domain when function changes
    const [min, max] = selectedFunction.domain;
    setXValue((min + max) / 2);
  }, [selectedFuncKey, selectedFunction.domain]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const { chartData, tangentLineData, currentPoint, slope } = useMemo(() => {
    const data = [];
    const [min, max] = selectedFunction.domain;
    const step = (max - min) / 200;
    for (let x = min; x <= max; x += step) {
      data.push({ x, y: selectedFunction.func(x) });
    }

    const y0 = selectedFunction.func(xValue);
    const m = selectedFunction.derivative(xValue);
    
    // Extend tangent line for better visualization
    const tangentLength = (max - min) / 4;
    const x1 = xValue - tangentLength;
    const y1 = y0 - m * tangentLength;
    const x2 = xValue + tangentLength;
    const y2 = y0 + m * tangentLength;
    
    return {
      chartData: data,
      tangentLineData: [{ x: x1, y: y1 }, { x: x2, y: y2 }],
      currentPoint: { x: xValue, y: y0 },
      slope: m,
    };
  }, [selectedFuncKey, xValue, selectedFunction]);

  const yIntercept = currentPoint.y - slope * currentPoint.x;
  const tangentEquation = `y = ${slope.toFixed(2)}x ${yIntercept >= 0 ? '+' : '-'} ${Math.abs(yIntercept).toFixed(2)}`;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="experiment-title"
    >
      <div 
        className="bg-slate-50 rounded-2xl shadow-2xl w-full max-w-6xl h-full max-h-[90vh] overflow-y-auto flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-slate-200 sticky top-0 bg-slate-50 z-10">
          <h2 id="experiment-title" className="text-2xl font-bold text-blue-800">Thí nghiệm: Đường tiếp tuyến</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200" aria-label="Đóng thí nghiệm">
            <CloseIcon className="w-6 h-6 text-slate-600" />
          </button>
        </header>

        <main className="p-4 md:p-8 flex-grow grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-700 mb-3">Chọn hàm số</h3>
              <div className="space-y-2">
                {(Object.keys(functions) as FunctionKey[]).map(key => (
                  <label key={key} className="flex items-center p-2 rounded-md hover:bg-slate-100 cursor-pointer">
                    <input 
                      type="radio" 
                      name="function-select" 
                      value={key}
                      checked={selectedFuncKey === key}
                      onChange={() => setSelectedFuncKey(key)}
                      className="h-4 w-4 text-blue-600 border-slate-300 focus:ring-blue-500"
                    />
                    <span className="ml-3 text-sm font-mono text-slate-700">{functions[key].label}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <label htmlFor="xValue" className="block text-sm font-medium text-slate-600">Chọn điểm trên trục x: <span className="font-bold text-blue-700">{xValue.toFixed(2)}</span></label>
              <input 
                type="range" id="xValue"
                min={selectedFunction.domain[0]}
                max={selectedFunction.domain[1]}
                step={selectedFunction.step}
                value={xValue}
                onChange={e => setXValue(Number(e.target.value))}
                className="mt-2 w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-2">
                <h3 className="text-lg font-semibold text-slate-700 mb-2">Thông tin tại điểm tiếp xúc</h3>
                <div className="flex justify-between text-sm"><span>Tọa độ điểm (x₀, y₀):</span> <span className="font-mono font-bold text-blue-700">{`(${currentPoint.x.toFixed(2)}, ${currentPoint.y.toFixed(2)})`}</span></div>
                <div className="flex justify-between text-sm"><span>Đạo hàm f'(x₀) (Hệ số góc):</span> <span className="font-mono font-bold text-green-600">{slope.toFixed(2)}</span></div>
                <hr className="my-2"/>
                <div className="text-sm">
                    <p>Phương trình tiếp tuyến:</p>
                    <p className="font-mono font-bold text-orange-600 text-center mt-1">{tangentEquation}</p>
                </div>
            </div>
          </div>
          
          <div className="lg:col-span-3 flex-grow min-h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" domain={selectedFunction.domain} tickCount={10} />
                <YAxis type="number" dataKey="y" domain={selectedFunction.range} tickCount={10} />
                <Tooltip content={<CustomTooltip />} />
                
                <Line data={chartData} type="monotone" dataKey="y" stroke="#3b82f6" strokeWidth={3} dot={false} name="f(x)" />
                <Line data={tangentLineData} type="linear" dataKey="y" stroke="#f97316" strokeWidth={2} dot={false} name="Tiếp tuyến"/>

                <ReferenceDot x={currentPoint.x} y={currentPoint.y} r={8} fill="#ef4444" stroke="white" strokeWidth={2} isFront={true} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TangentLineExperiment;