import React, { useState, useMemo, useEffect, FC } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot, Legend } from 'recharts';
import { CloseIcon } from '../icons';

const CustomTooltip: FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-slate-300 rounded-lg shadow-lg text-sm">
        <p className="font-bold mb-2">{`Thời gian (t): ${label.toFixed(2)}`}</p>
        {payload.map((pld: any) => (
          <p key={pld.dataKey} style={{ color: pld.color }}>
            {`${pld.name}: ${pld.value.toFixed(2)}`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const GrowthModelingExperiment: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [initialPopulation, setInitialPopulation] = useState(10); // P₀
  const [carryingCapacity, setCarryingCapacity] = useState(1000); // K
  const [growthRate, setGrowthRate] = useState(0.1); // r
  const [time, setTime] = useState(50);
  
  const MAX_TIME = 100;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const { chartData, inflectionPoint } = useMemo(() => {
    const data = [];
    const A = (carryingCapacity - initialPopulation) / initialPopulation;
    
    // P(t) = K / (1 + A * e^(-rt))
    const populationFunc = (t: number) => carryingCapacity / (1 + A * Math.exp(-growthRate * t));
    
    // P'(t) = r * P(t) * (1 - P(t)/K)
    const growthRateFunc = (p: number) => growthRate * p * (1 - p / carryingCapacity);

    for (let t = 0; t <= MAX_TIME; t++) {
      const population = populationFunc(t);
      const rate = growthRateFunc(population);
      data.push({ time: t, population, growthRate: rate });
    }

    // Time of inflection point: t = ln(A) / r
    const t_inflection = A > 0 ? Math.log(A) / growthRate : 0;
    const p_inflection = t_inflection > 0 ? populationFunc(t_inflection) : initialPopulation;
    const rate_max = t_inflection > 0 ? growthRateFunc(p_inflection) : growthRateFunc(initialPopulation);

    return { 
      chartData: data, 
      inflectionPoint: { time: t_inflection, population: p_inflection, growthRate: rate_max }
    };
  }, [initialPopulation, carryingCapacity, growthRate]);

  const currentTimeData = chartData.find(d => d.time === time) || chartData[0];
  
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog" aria-modal="true" aria-labelledby="experiment-title"
    >
      <div 
        className="bg-slate-50 rounded-2xl shadow-2xl w-full max-w-6xl h-full max-h-[90vh] overflow-y-auto flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-slate-200 sticky top-0 bg-slate-50 z-10">
          <h2 id="experiment-title" className="text-2xl font-bold text-blue-800">Thí nghiệm: Mô hình hóa Tăng trưởng</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200" aria-label="Đóng thí nghiệm">
            <CloseIcon className="w-6 h-6 text-slate-600" />
          </button>
        </header>

        <main className="p-4 md:p-8 flex-grow grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-semibold text-slate-700">Tham số mô hình</h3>
            <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-3">
              <div>
                <label htmlFor="initPop" className="block text-sm font-medium text-slate-600">Dân số ban đầu (P₀): <span className="font-bold text-blue-700">{initialPopulation}</span></label>
                <input type="range" id="initPop" min="1" max="500" step="1" value={initialPopulation} onChange={e => setInitialPopulation(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
              </div>
              <div>
                <label htmlFor="capacity" className="block text-sm font-medium text-slate-600">Sức chứa (K): <span className="font-bold text-blue-700">{carryingCapacity}</span></label>
                <input type="range" id="capacity" min="500" max="2000" step="10" value={carryingCapacity} onChange={e => setCarryingCapacity(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
              </div>
              <div>
                <label htmlFor="growthRate" className="block text-sm font-medium text-slate-600">Tốc độ tăng trưởng (r): <span className="font-bold text-blue-700">{growthRate.toFixed(2)}</span></label>
                <input type="range" id="growthRate" min="0.01" max="0.2" step="0.01" value={growthRate} onChange={e => setGrowthRate(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
              </div>
            </div>
             <div className="bg-white p-4 rounded-lg border border-slate-200">
                <label htmlFor="timeSlider" className="block text-sm font-medium text-slate-600">Thời gian (t): <span className="font-bold text-blue-700">{time}</span></label>
                <input type="range" id="timeSlider" min="0" max={MAX_TIME} step="1" value={time} onChange={e => setTime(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
             </div>
             <div className="bg-white p-4 rounded-lg border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-700 mb-2">Giá trị tại t = {time}</h3>
                <div className="space-y-1 text-sm text-slate-600">
                    <div className="flex justify-between"><span>Dân số:</span> <span className="font-mono font-bold text-blue-700">{currentTimeData.population.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>Tốc độ tăng trưởng:</span> <span className="font-mono font-bold text-emerald-600">{currentTimeData.growthRate.toFixed(2)}</span></div>
                </div>
             </div>
          </div>
          
          <div className="lg:col-span-3 space-y-4 flex flex-col">
            <div className="flex-1 min-h-[250px] bg-white p-2 rounded-lg border border-slate-200">
              <h4 className="text-center font-semibold text-slate-600">Dân số theo Thời gian (Đường cong Logistic)</h4>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" dataKey="time" name="Thời gian" domain={[0, 'dataMax']} label={{ value: 'Thời gian (t)', position: 'insideBottom', offset: -10 }} />
                  <YAxis type="number" dataKey="population" name="Dân số" domain={[0, 'dataMax + 100']} label={{ value: 'Dân số', angle: -90, position: 'insideLeft', offset: -10 }}/>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="top" height={36} />
                  <Line type="monotone" dataKey="population" name="Dân số (P)" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  <ReferenceDot x={time} y={currentTimeData.population} r={6} fill="#3b82f6" stroke="white" strokeWidth={2} isFront={true} />
                  {inflectionPoint.time > 0 && inflectionPoint.time < MAX_TIME && (
                    <ReferenceDot x={inflectionPoint.time} y={inflectionPoint.population} r={8} fill="#a855f7" stroke="white" strokeWidth={2} isFront={true} label={{ value: 'Điểm uốn', position: 'insideTopLeft', fill: '#a855f7'}} />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 min-h-[250px] bg-white p-2 rounded-lg border border-slate-200">
              <h4 className="text-center font-semibold text-slate-600">Tốc độ tăng trưởng theo Thời gian (Đạo hàm)</h4>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                   <XAxis type="number" dataKey="time" name="Thời gian" domain={[0, 'dataMax']} label={{ value: 'Thời gian (t)', position: 'insideBottom', offset: -10 }} />
                  <YAxis type="number" dataKey="growthRate" name="Tốc độ tăng trưởng" domain={[0, 'dataMax']} label={{ value: 'Tốc độ', angle: -90, position: 'insideLeft', offset: -10 }}/>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="top" height={36} />
                  <Line type="monotone" dataKey="growthRate" name="Tốc độ tăng trưởng (P')" stroke="#10b981" strokeWidth={2} dot={false} />
                  <ReferenceDot x={time} y={currentTimeData.growthRate} r={6} fill="#10b981" stroke="white" strokeWidth={2} isFront={true} />
                   {inflectionPoint.time > 0 && inflectionPoint.time < MAX_TIME && (
                    <ReferenceDot x={inflectionPoint.time} y={inflectionPoint.growthRate} r={8} fill="#a855f7" stroke="white" strokeWidth={2} isFront={true} label={{ value: 'Tốc độ tối đa', position: 'top', fill: '#a855f7'}} />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default GrowthModelingExperiment;
