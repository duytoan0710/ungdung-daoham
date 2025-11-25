import React from 'react';
import { LightbulbIcon } from '../icons';

const Section1_Origins: React.FC = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2">
        Nguồn Cội Của Đạo Hàm
      </h2>
      <p className="text-lg text-slate-700 leading-relaxed text-justify">
        Đạo hàm, một trong những ý tưởng vĩ đại nhất của toán học, không ra đời từ một khoảnh khắc duy nhất, mà là đỉnh cao của hàng thế kỷ nỗ lực giải quyết hai bài toán lớn đã thách thức những bộ óc vĩ đại nhất.
      </p>
      
      <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-lg shadow-sm">
        <div className="flex">
          <LightbulbIcon className="h-10 w-10 text-amber-500 mr-4 flex-shrink-0" />
          <div>
            <h3 className="font-bold text-xl text-amber-800 mb-2">Hai câu hỏi lớn, một phát kiến vĩ đại</h3>
            <ol className="list-decimal list-inside space-y-4 text-slate-700 text-justify">
              <li>
                <span className="font-semibold">Vấn đề Đường tiếp tuyến:</span> Từ thời Hy Lạp cổ đại, các nhà toán học đã cố gắng tìm đường thẳng "chạm" vào một đường cong tại một điểm duy nhất. Vấn đề này có vẻ trừu tượng, nhưng nó là chìa khóa để hiểu được "hướng đi" tức thời của một đối tượng đang chuyển động.
              </li>
              <li>
                <span className="font-semibold">Vấn đề Tốc độ tức thời:</span> Làm thế nào để xác định vận tốc của một vật thể rơi tại một thời điểm chính xác? Chúng ta có thể dễ dàng tính vận tốc trung bình, nhưng vận tốc tại một khoảnh khắc duy nhất là một khái niệm khó nắm bắt hơn nhiều.
              </li>
            </ol>
            <p className="mt-4 text-slate-700 font-medium text-justify">
              <span className="font-bold">Sự kết nối vĩ đại:</span> Isaac Newton và Gottfried Wilhelm Leibniz, làm việc độc lập vào thế kỷ 17, đã nhận ra rằng hai vấn đề này thực chất là một. Họ đã phát triển một phương pháp, gọi là "phép tính vi phân" (calculus), để tìm giới hạn của tỉ lệ thay đổi khi khoảng thời gian tiến dần về không. Khám phá này đã khai sinh ra đạo hàm, hợp nhất hình học và vật lý, và mở ra một kỷ nguyên mới cho khoa học.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section1_Origins;