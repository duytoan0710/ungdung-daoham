import React, { useState, useMemo, useEffect, FC } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';
import { CloseIcon } from '../icons';

const CustomTooltip: FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 border border-slate-300 rounded shadow-lg">
        <p className="font-bold">{`Vết cắt (x): ${label.toFixed(2)} cm`}</p>
        <p className="text-blue-600">{`Thể tích: ${payload[0].value.toFixed(2)} cm³`}</p>
      </div>
    );
  }
  return null;
};


const BoxOptimizationExperiment: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [sheetWidth, setSheetWidth] = useState(24);
  const [sheetLength, setSheetLength] = useState(30);
  const [cutSize, setCutSize] = useState(4);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const maxCutSize = Math.max(0.1, Math.floor(Math.min(sheetWidth, sheetLength) / 2 * 10) / 10);
  const safeCutSize = Math.max(0, Math.min(cutSize, maxCutSize));

  const { chartData, maxVolumePoint } = useMemo(() => {
    const data = [];
    const end = Math.min(sheetWidth, sheetLength) / 2;
    if (end <= 0) return { chartData: [], maxVolumePoint: { x: 0, volume: 0 } };
    
    const step = end / 100;

    for (let x = 0; x <= end; x += step) {
      const v = (sheetLength - 2 * x) * (sheetWidth - 2 * x) * x;
      data.push({ x: x, volume: v });
    }

    const a = 12;
    const b = -4 * (sheetLength + sheetWidth);
    const c = sheetLength * sheetWidth;
    const discriminant = b * b - 4 * a * c;
    
    let optimalX = 0;
    if (discriminant >= 0) {
      const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
      if (x2 > 0 && x2 < end) {
        optimalX = x2;
      }
    }
    const optimalV = (sheetLength - 2 * optimalX) * (sheetWidth - 2 * optimalX) * optimalX;
    
    return {
      chartData: data,
      maxVolumePoint: { x: optimalX, volume: optimalV },
    };
  }, [sheetWidth, sheetLength]);
  
  const boxWidth = sheetWidth - 2 * safeCutSize;
  const boxLength = sheetLength - 2 * safeCutSize;
  const volume = boxWidth * boxLength * safeCutSize;

  const vizContainerWidth = 288;
  const scale = vizContainerWidth / sheetWidth;
  const vizHeight = sheetLength * scale;
  const vizCut = safeCutSize * scale;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="experiment-title"
    >
      <div 
        className="bg-slate-50 rounded-2xl shadow-2xl w-full max-w-6xl h-full max-h-[90vh] overflow-y-auto flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-slate-200 sticky top-0 bg-slate-50 z-10">
          <h2 id="experiment-title" className="text-2xl font-bold text-blue-800">Thí nghiệm: Tối ưu hóa Chiếc hộp</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200" aria-label="Đóng thí nghiệm">
            <CloseIcon className="w-6 h-6 text-slate-600" />
          </button>
        </header>

        <main className="p-4 md:p-8 flex-grow grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* ----- Left Column: Controls & Visualization ----- */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-700 mb-2">Thông số tấm bìa</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sheetLength" className="block text-sm font-medium text-slate-600">Chiều dài (cm)</label>
                  <input type="number" id="sheetLength" value={sheetLength} onChange={e => setSheetLength(Math.max(1, Number(e.target.value)))} className="mt-1 w-full p-2 border border-slate-300 rounded-md"/>
                </div>
                 <div>
                  <label htmlFor="sheetWidth" className="block text-sm font-medium text-slate-600">Chiều rộng (cm)</label>
                  <input type="number" id="sheetWidth" value={sheetWidth} onChange={e => setSheetWidth(Math.max(1, Number(e.target.value)))} className="mt-1 w-full p-2 border border-slate-300 rounded-md"/>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="cutSize" className="block text-sm font-medium text-slate-600">Kích thước vết cắt (x): <span className="font-bold text-blue-700">{safeCutSize.toFixed(2)} cm</span></label>
              <input 
                type="range"
                id="cutSize"
                min="0"
                max={maxCutSize}
                step={maxCutSize / 100}
                value={safeCutSize}
                onChange={e => setCutSize(Number(e.target.value))}
                className="mt-1 w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-slate-700 mb-2">Trực quan hóa</h3>
              <div className="flex justify-center items-center bg-white p-4 rounded-lg border border-slate-200" style={{minHeight: '320px'}}>
                  <div 
                      className="relative bg-amber-100 border-2 border-amber-400 flex-shrink-0" 
                      style={{ width: `${vizContainerWidth}px`, height: `${vizHeight}px`}}
                  >
                      <div className="absolute bg-slate-50" style={{width: `${vizCut}px`, height: `${vizCut}px`, top: 0, left: 0}}></div>
                      <div className="absolute bg-slate-50" style={{width: `${vizCut}px`, height: `${vizCut}px`, top: 0, right: 0}}></div>
                      <div className="absolute bg-slate-50" style={{width: `${vizCut}px`, height: `${vizCut}px`, bottom: 0, left: 0}}></div>
                      <div className="absolute bg-slate-50" style={{width: `${vizCut}px`, height: `${vizCut}px`, bottom: 0, right: 0}}></div>

                      <div className="absolute border-l-2 border-dashed border-slate-500" style={{top: `${vizCut}px`, bottom: `${vizCut}px`, left: `${vizCut}px`}}></div>
                      <div className="absolute border-l-2 border-dashed border-slate-500" style={{top: `${vizCut}px`, bottom: `${vizCut}px`, right: `${vizCut}px`}}></div>
                      <div className="absolute border-t-2 border-dashed border-slate-500" style={{left: `${vizCut}px`, right: `${vizCut}px`, top: `${vizCut}px`}}></div>
                      <div className="absolute border-t-2 border-dashed border-slate-500" style={{left: `${vizCut}px`, right: `${vizCut}px`, bottom: `${vizCut}px`}}></div>
                  </div>
              </div>
            </div>
          </div>
          
          {/* ----- Right Column: Chart & Results ----- */}
          <div className="lg:col-span-3 space-y-6 flex flex-col">
              <div className="flex-grow min-h-[300px]">
                <h3 className="text-lg font-semibold text-slate-700 mb-2">Biểu đồ Thể tích theo Vết cắt</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="x" name="Vết cắt (x)" unit="cm" domain={[0, 'dataMax']} label={{ value: 'Kích thước vết cắt (x)', position: 'insideBottom', offset: -10 }} />
                    <YAxis type="number" dataKey="volume" name="Thể tích" unit="cm³" domain={[0, 'dataMax']} label={{ value: 'Thể tích (cm³)', angle: -90, position: 'insideLeft', offset: -10 }}/>
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="volume" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    <ReferenceDot x={safeCutSize} y={volume} r={6} fill="#ef4444" stroke="white" strokeWidth={2} isFront={true} />
                    <ReferenceDot x={maxVolumePoint.x} y={maxVolumePoint.volume} r={8} fill="rgb(22 163 74)" stroke="white" strokeWidth={2} isFront={true} label={{ value: 'Tối ưu', position: 'top', fill: 'rgb(22 163 74)'}}/>
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white p-4 rounded-lg border border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-700 mb-3">Kết quả tính toán</h3>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-slate-600">
                      <p>Kích thước hộp:</p>
                      <p className="font-mono text-right">{`${boxLength.toFixed(2)} x ${boxWidth.toFixed(2)} x ${safeCutSize.toFixed(2)} cm`}</p>
                      <p>Thể tích hiện tại:</p>
                      <p className="font-mono text-right text-blue-700 font-bold">{`${volume.toFixed(2)} cm³`}</p>
                      <hr className="col-span-2 my-1"/>
                      <p>Vết cắt tối ưu (x):</p>
                      <p className="font-mono text-right text-green-600 font-bold">{`${maxVolumePoint.x.toFixed(2)} cm`}</p>
                      <p>Thể tích lớn nhất:</p>
                      <p className="font-mono text-right text-green-600 font-bold">{`${maxVolumePoint.volume.toFixed(2)} cm³`}</p>
                  </div>
              </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BoxOptimizationExperiment;
