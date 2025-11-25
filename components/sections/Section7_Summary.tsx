import React from 'react';
import { LightbulbIcon } from '../icons';

const Section7_Summary: React.FC = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2">
        Hồi kết: Nắm vững Ngôn ngữ của Sự Thay đổi
      </h2>
      <p className="text-lg text-slate-700 leading-relaxed text-justify">
        Chúc mừng bạn đã hoàn thành hành trình khám phá đạo hàm! Từ những bài toán lịch sử ở <strong>Hồi 1</strong>, qua các quy tắc lý thuyết cốt lõi ở <strong>Hồi 3</strong>, đến việc giải quyết các thử thách ở <strong>Hồi 6</strong>, bạn đã trang bị cho mình một trong những công cụ tư duy mạnh mẽ nhất của khoa học.
      </p>

      <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg shadow-sm">
        <div className="flex">
          <LightbulbIcon className="h-10 w-10 text-green-600 mr-4 flex-shrink-0" />
          <div>
            <h3 className="font-bold text-xl text-green-800 mb-4">Từ Trừu tượng đến Trực quan: Những Gì Bạn Đã Học</h3>
            <ul className="list-disc list-inside space-y-3 text-slate-700 text-justify">
              <li>
                Bạn đã thấy rằng hai ý tưởng lớn – <strong>độ dốc của tiếp tuyến</strong> và <strong>tốc độ tức thời</strong> – thực chất là một. Đây chính là trái tim của đạo hàm.
              </li>
              <li>
                Bạn đã trực quan hóa điều này trong các <strong>"Thí nghiệm ảo"</strong>, nơi đường tiếp tuyến thay đổi theo từng điểm trên đồ thị và biểu đồ vận tốc chính là "đạo hàm" của biểu đồ vị trí.
              </li>
              <li>
                Bạn đã học cách sử dụng các quy tắc (Quy tắc Tích, Thương, Chuỗi) không chỉ để giải <strong>bài tập</strong>, mà còn để "giải mã" các hàm số phức tạp.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-semibold text-slate-800 mb-4">
          Không chỉ là công thức, mà là Chìa khóa Giải quyết Vấn đề
        </h3>
        <p className="text-slate-600 leading-relaxed text-justify mb-4">
          Quan trọng hơn, bạn đã thấy đạo hàm không chỉ nằm trên sách vở. Bạn đã dùng nó để:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg border border-slate-200">
                <h4 className="font-semibold text-blue-700">Tìm điểm "Tối ưu"</h4>
                <p className="text-sm text-slate-600 text-justify">Từ việc tạo ra chiếc hộp có thể tích lớn nhất đến việc tối đa hóa lợi nhuận, bạn biết cách tìm ra đâu là lựa chọn tốt nhất.</p>
            </div>
             <div className="bg-white p-4 rounded-lg border border-slate-200">
                <h4 className="font-semibold text-blue-700">Mô hình hóa Thế giới thực</h4>
                <p className="text-sm text-slate-600 text-justify">Bạn hiểu cách mô tả chuyển động của một vật, sự dao động của lò xo, hay sự tăng trưởng của một quần thể.</p>
            </div>
             <div className="bg-white p-4 rounded-lg border border-slate-200">
                <h4 className="font-semibold text-blue-700">Phân tích Tốc độ Liên quan</h4>
                <p className="text-sm text-slate-600 text-justify">Bạn có thể tìm ra một đại lượng đang thay đổi nhanh như thế nào khi biết sự thay đổi của một đại lượng khác có liên quan.</p>
            </div>
             <div className="bg-white p-4 rounded-lg border border-slate-200">
                <h4 className="font-semibold text-blue-700">Đưa ra Quyết định Kinh tế</h4>
                <p className="text-sm text-slate-600 text-justify">Bạn đã thấy cách "chi phí cận biên" - một ứng dụng trực tiếp của đạo hàm - giúp các doanh nghiệp đưa ra quyết định sản xuất hiệu quả.</p>
            </div>
        </div>
      </div>
      
      <p className="text-lg text-slate-700 leading-relaxed text-justify pt-4 border-t border-slate-200">
        Bạn không chỉ học xong một chương toán. <strong>Bạn đã học được ngôn ngữ của sự thay đổi.</strong> Giờ đây, khi nhìn vào thế giới, từ kinh tế, vật lý đến sinh học, bạn đã có một lăng kính mới để phân tích, một bộ công cụ mới để tối ưu, và một tư duy mới để hiểu được vạn vật vận hành như thế nào. Hãy tiếp tục áp dụng nó!
      </p>
    </div>
  );
};

export default Section7_Summary;
