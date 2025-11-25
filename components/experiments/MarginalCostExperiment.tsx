import React, { useState, useMemo, useEffect, FC } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot, Legend } from 'recharts';
import { CloseIcon } from '../icons';

const CustomTooltip: FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-slate-300 rounded-lg shadow-lg text-sm">
        <p className="font-bold mb-2">{`Số lượng (q): ${label}`}</p>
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

// --- Cost Functions ---
// Total Cost C(q) = fixed cost + variable cost
const totalCost = (q: number) => 0.01 * Math.pow(q, 3) - 0.9 * Math.pow(q, 2) + 30 * q + 200;
// Marginal Cost C'(q)
const marginalCost = (q: number) => 0.03 * Math.pow(q, 2) - 1.8 * q + 30;
// Average Cost AC(q) = C(q) / q
const averageCost = (q: number) => q > 0 ? totalCost(q) / q : 0;

const MarginalCostExperiment: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [quantity, setQuantity] = useState(30);
  const MAX_QUANTITY = 100;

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

  const { chartData, optimalPoint } = useMemo(() => {
    const data = [];
    for (let q = 0; q <= MAX_QUANTITY; q++) {
      const tc = totalCost(q);
      const mc = marginalCost(q);
      const ac = averageCost(q);
      data.push({ q, totalCost: tc, marginalCost: mc, averageCost: ac > 0 && ac < 200 ? ac : null });
    }

    // Find the point where MC intersects AC at its minimum
    let minAc = Infinity;
    let optQ = 0;
    for(let q = 1; q <= MAX_QUANTITY; q++) {
        const ac = averageCost(q);
        if(ac < minAc) {
            minAc = ac;
            optQ = q;
        }
    }

    return { 
        chartData: data, 
        optimalPoint: { q: optQ, cost: minAc }
    };
  }, []);

  const currentValues = {
    tc: totalCost(quantity),
    mc: marginalCost(quantity),
    ac: averageCost(quantity)
  };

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
          <h2 id="experiment-title" className="text-2xl font-bold text-blue-800">Thí nghiệm: Chi phí Cận biên</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200" aria-label="Đóng thí nghiệm">
            <CloseIcon className="w-6 h-6 text-slate-600" />
          </button>
        </header>

        <main className="p-4 md:p-8 flex-grow grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ----- Left Column: Controls & Results ----- */}
          <div className="space-y-6 flex flex-col">
             <div>
              <h3 className="text-lg font-semibold text-slate-700 mb-2">Bảng điều khiển</h3>
              <div className="bg-white p-4 rounded-lg border border-slate-200">
                <label htmlFor="quantity" className="block text-sm font-medium text-slate-600">Số lượng sản xuất (q): <span className="font-bold text-blue-700">{quantity}</span></label>
                <input 
                  type="range" id="quantity" min="0" max={MAX_QUANTITY} step="1" value={quantity}
                  onChange={e => setQuantity(Number(e.target.value))}
                  className="mt-1 w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-slate-200 flex-grow">
              <h3 className="text-lg font-semibold text-slate-700 mb-3">Kết quả tính toán</h3>
              <div className="space-y-2 text-slate-600">
                <div className="flex justify-between items-center">
                  <span>Tổng chi phí (TC):</span>
                  <span className="font-mono text-blue-700 font-bold">{currentValues.tc.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between items-center">
                  <span>Chi phí trung bình (AC):</span>
                  <span className="font-mono text-green-600 font-bold">{currentValues.ac.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Chi phí cận biên (MC):</span>
                  <span className="font-mono text-orange-500 font-bold">{currentValues.mc.toFixed(2)}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-200 text-sm text-slate-500 text-justify space-y-2">
                <p><strong>Chi phí cận biên (MC)</strong> là đạo hàm của Tổng chi phí (TC). Nó biểu thị chi phí để sản xuất thêm <strong>một</strong> đơn vị sản phẩm tại mức sản lượng hiện tại.</p>
                <p>Điểm sản xuất hiệu quả nhất là nơi đường MC cắt đường AC tại điểm thấp nhất của AC.</p>
              </div>
            </div>
          </div>
          
          {/* ----- Right Column: Charts ----- */}
          <div className="space-y-4 flex flex-col">
            <div className="flex-1 min-h-[250px] bg-white p-2 rounded-lg border border-slate-200">
              <h4 className="text-center font-semibold text-slate-600">Biểu đồ Tổng chi phí</h4>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" dataKey="q" name="Số lượng" unit="" domain={[0, 'dataMax']} label={{ value: 'Số lượng (q)', position: 'insideBottom', offset: -10 }} />
                  <YAxis type="number" dataKey="totalCost" name="Tổng chi phí" unit="" domain={[0, 'dataMax']} label={{ value: 'Tổng chi phí', angle: -90, position: 'insideLeft', offset: -10 }}/>
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="totalCost" name="Tổng chi phí" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  <ReferenceDot x={quantity} y={currentValues.tc} r={6} fill="#3b82f6" stroke="white" strokeWidth={2} isFront={true} />
                </LineChart>
              </ResponsiveContainer>
            </div>
             <div className="flex-1 min-h-[250px] bg-white p-2 rounded-lg border border-slate-200">
              <h4 className="text-center font-semibold text-slate-600">Biểu đồ Chi phí Cận biên và Trung bình</h4>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" dataKey="q" name="Số lượng" unit="" domain={[0, 'dataMax']} label={{ value: 'Số lượng (q)', position: 'insideBottom', offset: -10 }} />
                  <YAxis type="number" name="Chi phí" unit="" domain={[0, 50]} label={{ value: 'Chi phí', angle: -90, position: 'insideLeft', offset: -10 }}/>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="top" height={36}/>
                  <Line type="monotone" dataKey="marginalCost" name="Chi phí Cận biên (MC)" stroke="#f97316" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="averageCost" name="Chi phí Trung bình (AC)" stroke="#16a34a" strokeWidth={2} dot={false} />
                  <ReferenceDot x={quantity} y={currentValues.mc} r={6} fill="#f97316" stroke="white" strokeWidth={2} isFront={true} />
                  <ReferenceDot x={quantity} y={currentValues.ac} r={6} fill="#16a34a" stroke="white" strokeWidth={2} isFront={true} />
                  <ReferenceDot x={optimalPoint.q} y={optimalPoint.cost} r={8} fill="#7c3aed" stroke="white" strokeWidth={2} isFront={true} label={{ value: 'Hiệu quả', position: 'top', fill: '#7c3aed'}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MarginalCostExperiment;
