import React, { useState, useRef, useEffect, useCallback, FC } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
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

const VelocityAccelerationExperiment: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [acceleration, setAcceleration] = useState(2); // m/s^2
  const [isRunning, setIsRunning] = useState(false);
  const [data, setData] = useState<MotionData[]>([{ time: 0, position: 0, velocity: 0, acceleration: 2 }]);
  
  const motionState = useRef({ time: 0, position: 0, velocity: 0 });
  const animationFrameId = useRef<number | null>(null);
  const lastTimestamp = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [onClose]);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    animationFrameId.current = null;
    lastTimestamp.current = null;
    motionState.current = { time: 0, position: 0, velocity: 0 };
    setData([{ time: 0, position: 0, velocity: 0, acceleration }]);
  }, [acceleration]);

  useEffect(() => { handleReset() }, [acceleration, handleReset]);

  const animate = useCallback((timestamp: number) => {
    if (lastTimestamp.current === null) {
      lastTimestamp.current = timestamp;
      animationFrameId.current = requestAnimationFrame(animate);
      return;
    }

    const deltaTime = (timestamp - lastTimestamp.current) / 1000; // in seconds
    lastTimestamp.current = timestamp;

    motionState.current.time += deltaTime;
    motionState.current.position += motionState.current.velocity * deltaTime;
    motionState.current.velocity += acceleration * deltaTime;

    setData(prevData => [...prevData, { ...motionState.current, acceleration }]);
    animationFrameId.current = requestAnimationFrame(animate);
  }, [acceleration]);

  useEffect(() => {
    if (isRunning) {
      lastTimestamp.current = null;
      animationFrameId.current = requestAnimationFrame(animate);
    } else {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    }
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [isRunning, animate]);
  
  const currentData = data[data.length - 1];
  const positionLimit = 100;
  const carPositionPercent = Math.max(0, Math.min(100, (currentData.position / positionLimit) * 100));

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
          <h2 id="experiment-title" className="text-2xl font-bold text-blue-800">Thí nghiệm: Tốc độ và Gia tốc</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200" aria-label="Đóng thí nghiệm">
            <CloseIcon className="w-6 h-6 text-slate-600" />
          </button>
        </header>

        <main className="p-4 md:p-8 flex-grow grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-slate-700 mb-2">Bảng điều khiển</h3>
                <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <label htmlFor="acceleration" className="block text-sm font-medium text-slate-600">Gia tốc (a): <span className="font-bold text-blue-700">{acceleration.toFixed(2)} m/s²</span></label>
                    <input 
                        type="range" id="acceleration" min="-5" max="5" step="0.1" value={acceleration}
                        onChange={e => setAcceleration(Number(e.target.value))}
                        disabled={isRunning}
                        className="mt-1 w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50"
                    />
                    <div className="flex justify-center space-x-4 mt-4">
                        <button onClick={() => setIsRunning(!isRunning)} className="px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 w-28">
                            {isRunning ? 'Tạm dừng' : 'Bắt đầu'}
                        </button>
                        <button onClick={handleReset} className="px-4 py-2 font-semibold text-slate-700 bg-slate-200 rounded-lg hover:bg-slate-300 w-28">
                            Đặt lại
                        </button>
                    </div>
                </div>
            </div>
            
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-700">Trực quan hóa</h3>
                <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <div className="relative w-full h-16 bg-slate-200 rounded-full overflow-hidden">
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-400"></div>
                        <div className="absolute top-1/2 -translate-y-1/2 text-4xl" style={{ left: `calc(${carPositionPercent}% - 18px)` }}>
                            🚗
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-slate-200 grid grid-cols-2 gap-x-4 gap-y-2">
                    <p>Thời gian (t): <span className="font-mono text-blue-700 font-bold float-right">{currentData.time.toFixed(2)} s</span></p>
                    <p>Vị trí (s): <span className="font-mono text-blue-700 font-bold float-right">{currentData.position.toFixed(2)} m</span></p>
                    <p>Vận tốc (v): <span className="font-mono text-blue-700 font-bold float-right">{currentData.velocity.toFixed(2)} m/s</span></p>
                    <p>Gia tốc (a): <span className="font-mono text-blue-700 font-bold float-right">{currentData.acceleration.toFixed(2)} m/s²</span></p>
                </div>
            </div>
          </div>
          
          <div className="lg:col-span-3 space-y-4 flex flex-col">
              <div className="flex-grow min-h-[200px] bg-white p-2 rounded-lg border border-slate-200">
                <h4 className="text-center font-semibold text-slate-600">Vị trí vs. Thời gian</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="time" name="Thời gian" unit="s" domain={[0, 'dataMax']} />
                    <YAxis dataKey="position" name="Vị trí" unit="m" domain={['auto', 'auto']} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="position" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-grow min-h-[200px] bg-white p-2 rounded-lg border border-slate-200">
                <h4 className="text-center font-semibold text-slate-600">Vận tốc vs. Thời gian</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="time" name="Thời gian" unit="s" domain={[0, 'dataMax']} />
                    <YAxis dataKey="velocity" name="Vận tốc" unit="m/s" domain={['auto', 'auto']} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="velocity" stroke="#16a34a" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
               <div className="flex-grow min-h-[200px] bg-white p-2 rounded-lg border border-slate-200">
                <h4 className="text-center font-semibold text-slate-600">Gia tốc vs. Thời gian</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="time" name="Thời gian" unit="s" domain={[0, 'dataMax']} />
                    <YAxis dataKey="acceleration" name="Gia tốc" unit="m/s²" domain={[-6, 6]} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="acceleration" stroke="#ef4444" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default VelocityAccelerationExperiment;
