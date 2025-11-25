import React, { useState } from 'react';
import BoxOptimizationExperiment from '../experiments/BoxOptimizationExperiment';
import VelocityAccelerationExperiment from '../experiments/VelocityAccelerationExperiment';
import MarginalCostExperiment from '../experiments/MarginalCostExperiment';
import GrowthModelingExperiment from '../experiments/GrowthModelingExperiment';
import SpringMotionExperiment from '../experiments/SpringMotionExperiment';
import TangentLineExperiment from '../experiments/TangentLineExperiment';

const ExperimentCard: React.FC<{title: string; description: string, onClick?: () => void}> = ({ title, description, onClick }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
        <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
        <p className="text-slate-600 flex-grow mb-4 text-justify">{description}</p>
        {onClick ? (
            <button onClick={onClick} className="text-blue-600 font-semibold hover:text-blue-800 self-start text-left">
                Mở Thí nghiệm →
            </button>
        ) : (
            <span className="text-slate-400 font-semibold self-start cursor-not-allowed">
                Sắp ra mắt...
            </span>
        )}
    </div>
);

const Section5_Experiments: React.FC = () => {
  const [isBoxExperimentOpen, setIsBoxExperimentOpen] = useState(false);
  const [isVelocityExperimentOpen, setIsVelocityExperimentOpen] = useState(false);
  const [isEconomicsExperimentOpen, setIsEconomicsExperimentOpen] = useState(false);
  const [isGrowthExperimentOpen, setIsGrowthExperimentOpen] = useState(false);
  const [isSpringExperimentOpen, setIsSpringExperimentOpen] = useState(false);
  const [isTangentLineExperimentOpen, setIsTangentLineExperimentOpen] = useState(false);


  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2">
        Thí nghiệm ảo
      </h2>
      <p className="text-lg text-slate-700 leading-relaxed text-justify">
        Kiến thức lý thuyết là nền tảng, nhưng việc "chạm" vào các khái niệm sẽ giúp bạn hiểu sâu hơn. Hãy tương tác với các mô hình dưới đây. Nhấn vào mỗi thẻ để bắt đầu một thí nghiệm.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ExperimentCard 
            title="Tối ưu hóa Chiếc hộp" 
            description="Trực quan hóa bài toán cắt tấm bìa để tạo ra chiếc hộp có thể tích lớn nhất. Xem thể tích thay đổi như thế nào khi bạn thay đổi kích thước vết cắt."
            onClick={() => setIsBoxExperimentOpen(true)}
        />
        <ExperimentCard 
            title="Tốc độ và Gia tốc" 
            description="Điều khiển một chiếc xe và xem đồ thị quãng đường, vận tốc, và gia tốc thay đổi trong thời gian thực. Quan sát mối liên hệ giữa chúng qua đạo hàm." 
            onClick={() => setIsVelocityExperimentOpen(true)}
        />
        <ExperimentCard 
            title="Kinh tế học: Chi phí Cận biên" 
            description="Khám phá khái niệm chi phí cận biên - đạo hàm của hàm chi phí. Tìm hiểu cách các doanh nghiệp sử dụng nó để đưa ra quyết định sản xuất." 
            onClick={() => setIsEconomicsExperimentOpen(true)}
        />
        <ExperimentCard 
            title="Mô hình hóa Tăng trưởng" 
            description="Xem cách đạo hàm mô tả tốc độ tăng trưởng của dân số hoặc sự lây lan của một dịch bệnh. Điều chỉnh các tham số để thấy kết quả khác nhau." 
            onClick={() => setIsGrowthExperimentOpen(true)}
        />
        <ExperimentCard 
            title="Vật lý: Chuyển động của Lò xo" 
            description="Quan sát mối quan hệ giữa vị trí, vận tốc và gia tốc của một vật gắn vào lò xo. Đạo hàm giúp mô tả dao động điều hòa này." 
            onClick={() => setIsSpringExperimentOpen(true)}
        />
        <ExperimentCard 
            title="Đường tiếp tuyến" 
            description="Di chuyển một điểm trên một đường cong bất kỳ và xem đường tiếp tuyến thay đổi theo. Hiểu rõ ý nghĩa hình học của đạo hàm." 
            onClick={() => setIsTangentLineExperimentOpen(true)}
        />
      </div>

      {isBoxExperimentOpen && <BoxOptimizationExperiment onClose={() => setIsBoxExperimentOpen(false)} />}
      {isVelocityExperimentOpen && <VelocityAccelerationExperiment onClose={() => setIsVelocityExperimentOpen(false)} />}
      {isEconomicsExperimentOpen && <MarginalCostExperiment onClose={() => setIsEconomicsExperimentOpen(false)} />}
      {isGrowthExperimentOpen && <GrowthModelingExperiment onClose={() => setIsGrowthExperimentOpen(false)} />}
      {isSpringExperimentOpen && <SpringMotionExperiment onClose={() => setIsSpringExperimentOpen(false)} />}
      {isTangentLineExperimentOpen && <TangentLineExperiment onClose={() => setIsTangentLineExperimentOpen(false)} />}
    </div>
  );
};

export default Section5_Experiments;