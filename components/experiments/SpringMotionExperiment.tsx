import React, { useState, useRef, useEffect, useCallback, useMemo, FC } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';
import { CloseIcon } from '../icons';

type MotionData = {
  time: number;
  position: number;
  velocity: number;
  acceleration: number;
};

const CustomTooltip: FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 border border-slate-300 rounded shadow-lg">
        <p className="font-bold">{`Thời gian: ${label.toFixed(2)} s`}</p>
        <p style={{ color: payload[0].stroke }}>{`${payload[0].name}: ${payload[0].value.toFixed(2)}`}</p>
      </div>
    );
  }
  return null;
};

const SpringMotionExperiment: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [amplitude, setAmplitude] = useState(10); // A
  const [angularFrequency, setAngularFrequency] = useState(2); // ω
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);

  const animationFrameId = useRef<number | null>(null);
  const lastTimestamp = useRef<number | null>(null);
  const timeRef = useRef(0);
  
  const SIMULATION_DURATION = 20; // Pre-calculate 20 seconds of data

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [onClose]);

  const chartData = useMemo(() => {
    const data: MotionData[] = [];
    for (let t = 0; t <= SIMULATION_DURATION; t += 0.05) {
      data.push({
        time: t,
        position: amplitude * Math.cos(angularFrequency * t),
        velocity: -amplitude * angularFrequency * Math.sin(angularFrequency * t),
        acceleration: -amplitude * Math.pow(angularFrequency, 2) * Math.cos(angularFrequency * t),
      });
    }
    return data;
  }, [amplitude, angularFrequency]);
  
  const handleReset = useCallback(() => {
    setIsRunning(false);
    if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    animationFrameId.current = null;
    lastTimestamp.current = null;
    timeRef.current = 0;
    setTime(0);
  }, []);

  useEffect(() => { handleReset() }, [amplitude, angularFrequency, handleReset]);

  const animate = useCallback((timestamp: number) => {
    if (lastTimestamp.current === null) {
      lastTimestamp.current = timestamp;
      animationFrameId.current = requestAnimationFrame(animate);
      return;
    }

    const deltaTime = (timestamp - lastTimestamp.current) / 1000;
    lastTimestamp.current = timestamp;
    
    timeRef.current += deltaTime;
    if (timeRef.current > SIMULATION_DURATION) {
        timeRef.current = 0; // Loop the animation
    }
    setTime(timeRef.current);

    animationFrameId.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (isRunning) {
      lastTimestamp.current = performance.now();
      animationFrameId.current = requestAnimationFrame(animate);
    } else {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    }
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [isRunning, animate]);

  const currentData = {
      position: amplitude * Math.cos(angularFrequency * time),
      velocity: -amplitude * angularFrequency * Math.sin(angularFrequency * time),
      acceleration: -amplitude * Math.pow(angularFrequency, 2) * Math.cos(angularFrequency * time),
  };

  const visualizationPosition = (currentData.position / amplitude) * 50 + 50; // map to 0-100%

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
          <h2 id="experiment-title" className="text-2xl font-bold text-blue-800">Thí nghiệm: Chuyển động của Lò xo</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200" aria-label="Đóng thí nghiệm">
            <CloseIcon className="w-6 h-6 text-slate-600" />
          </button>
        </header>

        <main className="p-4 md:p-8 flex-grow grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-3">
              <h3 className="text-lg font-semibold text-slate-700">Thông số</h3>
              <div>
                <label htmlFor="amplitude" className="block text-sm font-medium text-slate-600">Biên độ (A): <span className="font-bold text-blue-700">{amplitude.toFixed(1)} cm</span></label>
                <input type="range" id="amplitude" min="1" max="10" step="0.5" value={amplitude} onChange={e => setAmplitude(Number(e.target.value))} disabled={isRunning} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50" />
              </div>
              <div>
                <label htmlFor="frequency" className="block text-sm font-medium text-slate-600">Tần số góc (ω): <span className="font-bold text-blue-700">{angularFrequency.toFixed(1)} rad/s</span></label>
                <input type="range" id="frequency" min="0.5" max="5" step="0.1" value={angularFrequency} onChange={e => setAngularFrequency(Number(e.target.value))} disabled={isRunning} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50" />
              </div>
              <div className="flex justify-center space-x-4 pt-2">
                <button onClick={() => setIsRunning(!isRunning)} className="px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 w-28">
                  {isRunning ? 'Tạm dừng' : 'Bắt đầu'}
                </button>
                <button onClick={handleReset} className="px-4 py-2 font-semibold text-slate-700 bg-slate-200 rounded-lg hover:bg-slate-300 w-28">
                  Đặt lại
                </button>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-700 mb-4">Trực quan hóa</h3>
              <div className="relative w-full h-24">
                  <div className="absolute top-1/2 -translate-y-1/2 w-4 h-16 bg-slate-600 rounded-r-md"></div>
                  <div className="absolute top-1/2 left-4 h-0.5 bg-slate-300" style={{width: 'calc(100% - 32px)'}}></div>
                  <div className="absolute top-1/2 -translate-y-1/2 h-10" style={{ left: '16px', width: `calc(${visualizationPosition}% - 16px)`}}>
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="stroke-slate-500" strokeWidth="2">
                        <line x1="0" y1="50%" x2="10%" y2="50%" />
                        <polyline points="10%,50% 15%,0% 25%,100% 35%,0% 45%,100% 55%,0% 65%,100% 75%,0% 85%,100% 90%,50%" fill="none" />
                        <line x1="90%" y1="50%" x2="100%" y2="50%" />
                    </svg>
                  </div>
                  <div className="absolute top-1/2 -translate-y-1/2 w-10 h-10 bg-sky-500 rounded-md shadow-lg border-2 border-sky-700" style={{ left: `calc(${visualizationPosition}% - 20px)`}}></div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-slate-200 grid grid-cols-2 gap-x-4 gap-y-2">
              <p>Thời gian (t): <span className="font-mono text-blue-700 font-bold float-right">{time.toFixed(2)} s</span></p>
              <p>Vị trí (x): <span className="font-mono text-blue-700 font-bold float-right">{currentData.position.toFixed(2)} cm</span></p>
              <p>Vận tốc (v): <span className="font-mono text-green-600 font-bold float-right">{currentData.velocity.toFixed(2)} cm/s</span></p>
              <p>Gia tốc (a): <span className="font-mono text-red-600 font-bold float-right">{currentData.acceleration.toFixed(2)} cm/s²</span></p>
            </div>
          </div>
          
          <div className="lg:col-span-3 space-y-2 flex flex-col">
              <div className="flex-grow min-h-[180px] bg-white p-2 rounded-lg border border-slate-200">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="time" name="Time" unit="s" domain={[0, SIMULATION_DURATION]} allowDecimals={false}/>
                    <YAxis dataKey="position" name="Vị trí" unit="cm" domain={[-amplitude, amplitude]} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line name="Vị trí (x)" type="monotone" dataKey="position" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    <ReferenceDot x={time} y={currentData.position} r={6} fill="#3b82f6" stroke="white" strokeWidth={2} isFront={true} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-grow min-h-[180px] bg-white p-2 rounded-lg border border-slate-200">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="time" name="Time" unit="s" domain={[0, SIMULATION_DURATION]} allowDecimals={false}/>
                    <YAxis dataKey="velocity" name="Vận tốc" unit="cm/s" domain={[-amplitude * angularFrequency, amplitude * angularFrequency]} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line name="Vận tốc (v = x')" type="monotone" dataKey="velocity" stroke="#16a34a" strokeWidth={2} dot={false} />
                    <ReferenceDot x={time} y={currentData.velocity} r={6} fill="#16a34a" stroke="white" strokeWidth={2} isFront={true} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
               <div className="flex-grow min-h-[180px] bg-white p-2 rounded-lg border border-slate-200">
                <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="time" name="Time" unit="s" domain={[0, SIMULATION_DURATION]} allowDecimals={false}/>
                    <YAxis dataKey="acceleration" name="Gia tốc" unit="cm/s²" domain={[-amplitude * Math.pow(angularFrequency, 2), amplitude * Math.pow(angularFrequency, 2)]} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line name="Gia tốc (a = v')" type="monotone" dataKey="acceleration" stroke="#ef4444" strokeWidth={2} dot={false} />
                    <ReferenceDot x={time} y={currentData.acceleration} r={6} fill="#ef4444" stroke="white" strokeWidth={2} isFront={true} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SpringMotionExperiment;