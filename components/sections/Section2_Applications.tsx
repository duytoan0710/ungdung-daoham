import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';
import {
  PhysicsIcon,
  EconomicsIcon,
  EngineeringIcon,
  BiologyIcon,
  ComputerScienceIcon,
  MedicineIcon,
} from '../icons';

const data = Array.from({ length: 41 }, (_, i) => {
    const x = i;
    // A function like -0.1x^2 + 4x + 10 to model profit vs production
    const y = -0.1 * x * x + 4 * x + 10;
    return { x, profit: Math.max(0, y) };
});

const applications = [
  {
    icon: PhysicsIcon,
    title: 'Vật lý',
    description: [
        'Tính toán vận tốc tức thời, gia tốc trong chuyển động học.',
        'Xác định cường độ dòng điện từ sự thay đổi của điện tích.',
        'Mô tả tốc độ phân rã phóng xạ.',
    ],
    color: 'text-sky-500',
  },
  {
    icon: EconomicsIcon,
    title: 'Kinh tế học',
    description: [
        'Xác định chi phí và doanh thu cận biên để tối ưu hóa sản xuất.',
        'Phân tích độ co giãn của cầu để dự báo phản ứng thị trường.',
        'Mô hình hóa lợi ích cận biên.',
    ],
    color: 'text-emerald-500',
  },
  {
    icon: EngineeringIcon,
    title: 'Kỹ thuật',
    description: [
        'Thiết kế các cấu trúc tối ưu (cầu, đập).',
        'Tối ưu hóa hình dạng khí động học.',
        'Phân tích sự thay đổi tín hiệu trong điện tử và viễn thông.',
    ],
    color: 'text-slate-500',
  },
  {
    icon: BiologyIcon,
    title: 'Sinh học',
    description: [
        'Mô hình hóa tốc độ tăng trưởng của quần thể.',
        'Nghiên cứu động học enzyme và các phản ứng hóa sinh.',
        'Phân tích tốc độ truyền tín hiệu thần kinh.',
    ],
    color: 'text-lime-600',
  },
  {
    icon: ComputerScienceIcon,
    title: 'Khoa học máy tính',
    description: [
        'Làm nền tảng cho thuật toán tối ưu hóa như Gradient Descent.',
        'Tính toán vector pháp tuyến trong đồ họa máy tính.',
    ],
    color: 'text-indigo-500',
  },
  {
    icon: MedicineIcon,
    title: 'Y học',
    description: [
        'Nghiên cứu dược động học (hấp thụ và thải trừ thuốc).',
        'Mô hình hóa tốc độ phát triển của khối u.',
        'Phân tích tín hiệu y tế như điện tâm đồ (ECG).',
    ],
    color: 'text-red-500',
  },
];


const Section2_Applications: React.FC = () => {
    const [sliderValue, setSliderValue] = useState(20);
    
    const derivative = -0.2 * sliderValue + 4;
    const currentProfit = -0.1 * sliderValue * sliderValue + 4 * sliderValue + 10;

    let derivativeColor = 'text-slate-500';
    let derivativeText = `Tốc độ thay đổi: ${derivative.toFixed(2)}`;
    if (Math.abs(derivative) < 0.1) {
        derivativeColor = 'text-green-600 font-bold';
        derivativeText = 'Đạt đỉnh lợi nhuận!';
    } else if (derivative > 0) {
        derivativeColor = 'text-blue-600';
        derivativeText = `Lợi nhuận đang tăng (độ dốc: ${derivative.toFixed(2)})`;
    } else {
        derivativeColor = 'text-red-600';
        derivativeText = `Lợi nhuận đang giảm (độ dốc: ${derivative.toFixed(2)})`;
    }


  return (
    <div className="space-y-12">
      <h2 className="text-3xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2">
        Đạo hàm trong Cuộc sống
      </h2>
      <p className="text-lg text-slate-700 leading-relaxed text-justify">
        Đạo hàm không chỉ nằm trên sách vở. Nó là một công cụ mạnh mẽ ẩn sau rất nhiều khía cạnh của thế giới hiện đại, giúp chúng ta mô hình hóa, tối ưu hóa và giải quyết các vấn đề thực tế.
      </p>

      <div>
        <h3 className="text-2xl font-semibold text-slate-800 mb-6">
            Những bài toán thực tiễn mà đạo hàm giải quyết:
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center mb-4">
                        <app.icon className={`w-8 h-8 mr-4 ${app.color}`} />
                        <h4 className="text-xl font-bold text-slate-800">{app.title}</h4>
                    </div>
                    <ul className="text-slate-600 leading-relaxed list-disc list-inside space-y-1 text-justify">
                        {app.description.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                         <li className="italic text-slate-500">Và nhiều ứng dụng khác...</li>
                    </ul>
                </div>
            ))}
        </div>
      </div>

      <p className="text-center text-slate-600 font-medium text-lg pt-4 border-t border-slate-200">Bây giờ, hãy cùng khám phá sâu hơn một ví dụ cụ thể...</p>
      
      <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
        <h3 className="font-bold text-xl text-slate-800 mb-2">Ví dụ tương tác - Kinh tế học: Tối ưu hóa lợi nhuận</h3>
        <p className="text-slate-600 mb-4 text-justify">
            Biểu đồ này cho thấy lợi nhuận của một công ty thay đổi theo số lượng sản phẩm sản xuất. Việc sử dụng đạo hàm cho phép chúng ta tìm ra "điểm ngọt" - số lượng sản phẩm cần sản xuất để đạt được lợi nhuận tối đa. Tại điểm này, tốc độ thay đổi của lợi nhuận (đạo hàm) bằng không.
        </p>
        <p className="text-slate-600 mb-6 text-justify">
            <span className="font-semibold">Hãy tương tác!</span> Kéo thanh trượt bên dưới để xem tốc độ thay đổi lợi nhuận (độ dốc của đường tiếp tuyến) và tìm điểm mà lợi nhuận đạt cực đại.
        </p>

        <div className="w-full h-80 mb-6">
            <ResponsiveContainer>
                <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" label={{ value: 'Số lượng sản phẩm', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Lợi nhuận', angle: -90, position: 'insideLeft' }} />
                    <Tooltip formatter={(value) => (value as number).toFixed(2)} />
                    <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={3} dot={false} />
                    <ReferenceDot x={sliderValue} y={currentProfit} r={8} fill="#ef4444" stroke="white" strokeWidth={2} isFront={true} />
                </LineChart>
            </ResponsiveContainer>
        </div>

        <div className="px-4">
            <input 
                type="range" 
                min="0" 
                max="40" 
                value={sliderValue} 
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-sm text-slate-500 mt-2">
                <span>0 sản phẩm</span>
                <span>20 sản phẩm</span>
                <span>40 sản phẩm</span>
            </div>
            <div className="mt-4 text-center text-lg">
                <p>Sản xuất: <span className="font-bold text-blue-700">{sliderValue}</span> sản phẩm</p>
                <p className={`${derivativeColor} transition-colors duration-300`}>{derivativeText}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Section2_Applications;