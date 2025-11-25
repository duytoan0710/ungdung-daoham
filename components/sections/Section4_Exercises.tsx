import React, { useState } from 'react';
import AccordionItem from '../AccordionItem';

// A local component for practice problems with a show/hide solution button
const PracticeProblem: React.FC<{ problem: React.ReactNode; solution: React.ReactNode; }> = ({ problem, solution }) => {
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg mt-4">
      <p className="font-semibold text-amber-800">Bài tập vận dụng:</p>
      <div className="text-justify text-slate-700">{problem}</div>
      <button
        onClick={() => setShowSolution(!showSolution)}
        className="mt-3 bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
      >
        {showSolution ? 'Ẩn lời giải' : 'Hiện lời giải'}
      </button>
      {showSolution && (
        <div className="mt-4 pt-4 border-t border-amber-200 text-slate-700 space-y-2 text-justify">
          {solution}
        </div>
      )}
    </div>
  );
};


const Section4_Exercises: React.FC = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-8">
        Các dạng bài tập và phương pháp
      </h2>
      
      <AccordionItem title="Dạng 1: Tìm đạo hàm bằng quy tắc">
        <p className="text-justify">
          Đây là dạng cơ bản nhất, yêu cầu bạn áp dụng thành thạo các quy tắc tính đạo hàm đã học ở Hồi 3 để tìm đạo hàm của các hàm số cho trước.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
            <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Xác định dạng của hàm số (tổng, hiệu, tích, thương, hay hàm hợp?).</li>
              <li><strong>Bước 2:</strong> Chọn đúng quy tắc tương ứng. Nếu là hàm phức tạp, hãy tách nó thành các phần nhỏ hơn.</li>
              <li><strong>Bước 3:</strong> Áp dụng công thức cẩn thận, đặc biệt với Quy tắc Chuỗi (Chain Rule).</li>
            </ul>
        </div>
        <PracticeProblem
          problem={<p>Tìm đạo hàm của hàm số: <code className="font-mono bg-slate-200 px-1 rounded">ƒ(x) = (x³ + 2)cos(x)</code></p>}
          solution={
            <div>
              <p>Đây là đạo hàm của một tích (dạng u·v).</p>
              <ul className="list-disc list-inside ml-4">
                <li>Đặt <code className="font-mono bg-slate-200 px-1 rounded">u = x³ + 2</code> → <code className="font-mono bg-slate-200 px-1 rounded">u' = 3x²</code>.</li>
                <li>Đặt <code className="font-mono bg-slate-200 px-1 rounded">v = cos(x)</code> → <code className="font-mono bg-slate-200 px-1 rounded">v' = -sin(x)</code>.</li>
              </ul>
              <p>Áp dụng Quy tắc Tích: <code className="font-mono bg-slate-200 px-1 rounded">(uv)' = u'v + uv'</code></p>
              <p>ƒ'(x) = (3x²)·cos(x) + (x³ + 2)·(-sin(x))</p>
              <p><strong>Kết quả:</strong> <code className="font-mono bg-slate-200 px-1 rounded">ƒ'(x) = 3x²cos(x) - (x³ + 2)sin(x)</code></p>
            </div>
          }
        />
      </AccordionItem>

      <AccordionItem title="Dạng 2: Bài toán tối ưu hóa">
         <p className="text-justify">
          Đây là một trong những ứng dụng mạnh mẽ nhất của đạo hàm: tìm giá trị lớn nhất (cực đại) hoặc nhỏ nhất (cực tiểu) của một hàm số. Nguyên tắc cốt lõi là tại các điểm cực trị, độ dốc của tiếp tuyến bằng 0, tức là đạo hàm bằng 0.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
            <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Xác định đại lượng cần tối ưu (ví dụ: thể tích, lợi nhuận...).</li>
              <li><strong>Bước 2:</strong> Thiết lập một hàm số biểu diễn đại lượng đó theo một biến số duy nhất (V(x)).</li>
              <li><strong>Bước 3:</strong> Tìm đạo hàm của hàm số đó (V'(x)).</li>
              <li><strong>Bước 4:</strong> Giải phương trình đạo hàm bằng 0 để tìm các điểm tới hạn.</li>
              <li><strong>Bước 5:</strong> Kiểm tra xem điểm nào cho giá trị lớn nhất/nhỏ nhất.</li>
            </ul>
        </div>
        <PracticeProblem
          problem="Một công ty muốn làm một chiếc hộp không nắp từ một tấm bìa hình vuông cạnh 24cm bằng cách cắt bốn hình vuông bằng nhau ở bốn góc rồi gập lại. Hỏi cạnh của hình vuông bị cắt phải bằng bao nhiêu để thể tích của hộp là lớn nhất?"
          solution={
            <div>
              <p>Gọi x là cạnh của hình vuông bị cắt (điều kiện: 0 &lt; x &lt; 12).</p>
              <p>Cạnh đáy của hộp là <code className="font-mono bg-slate-200 px-1 rounded">24 - 2x</code>. Chiều cao là <code className="font-mono bg-slate-200 px-1 rounded">x</code>.</p>
              <p>Hàm thể tích: <code className="font-mono bg-slate-200 px-1 rounded">V(x) = (24 - 2x)² · x = 4x³ - 96x² + 576x</code></p>
              <p>Đạo hàm: <code className="font-mono bg-slate-200 px-1 rounded">V'(x) = 12x² - 192x + 576</code></p>
              <p>Cho <code className="font-mono bg-slate-200 px-1 rounded">V'(x) = 0</code> ⇔ <code className="font-mono bg-slate-200 px-1 rounded">12(x² - 16x + 48) = 0</code></p>
              <p>Giải phương trình, ta được <code className="font-mono bg-slate-200 px-1 rounded">x = 4</code> (nhận) hoặc <code className="font-mono bg-slate-200 px-1 rounded">x = 12</code> (loại).</p>
              <p><strong>Kết quả:</strong> Để thể tích lớn nhất, cạnh hình vuông bị cắt phải là 4cm.</p>
            </div>
          }
        />
      </AccordionItem>

      <AccordionItem title="Dạng 3: Bài toán về tốc độ liên quan (Related Rates)">
        <p className="text-justify">
          Trong thực tế, nhiều đại lượng thay đổi theo thời gian và có liên quan đến nhau. Dạng bài toán này yêu cầu tìm tốc độ thay đổi của một đại lượng khi biết tốc độ thay đổi của đại lượng khác. Chìa khóa là Quy tắc Chuỗi (Chain Rule).
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
            <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Xác định các biến số, hằng số, tốc độ đã cho và tốc độ cần tìm.</li>
              <li><strong>Bước 2:</strong> Tìm một phương trình liên hệ các biến số.</li>
              <li><strong>Bước 3:</strong> Lấy đạo hàm hai vế của phương trình theo thời gian t.</li>
              <li><strong>Bước 4:</strong> Thay các giá trị đã biết vào và giải để tìm tốc độ cần tìm.</li>
            </ul>
        </div>
        <PracticeProblem
          problem="Không khí được bơm vào một quả bóng hình cầu với tốc độ 10 cm³/s. Tốc độ tăng của bán kính quả bóng là bao nhiêu khi bán kính là 5cm?"
          solution={
             <div>
              <p>Ta có: <code className="font-mono bg-slate-200 px-1 rounded">dV/dt = 10 cm³/s</code>. Cần tìm <code className="font-mono bg-slate-200 px-1 rounded">dr/dt</code> khi <code className="font-mono bg-slate-200 px-1 rounded">r = 5 cm</code>.</p>
              <p>Phương trình liên hệ: <code className="font-mono bg-slate-200 px-1 rounded">V = (4/3)πr³</code>.</p>
              <p>Lấy đạo hàm theo t: <code className="font-mono bg-slate-200 px-1 rounded">dV/dt = 4πr² · (dr/dt)</code>.</p>
              <p>Thay số: <code className="font-mono bg-slate-200 px-1 rounded">10 = 4π(5)² · (dr/dt)</code> → <code className="font-mono bg-slate-200 px-1 rounded">10 = 100π · (dr/dt)</code>.</p>
              <p><strong>Kết quả:</strong> <code className="font-mono bg-slate-200 px-1 rounded">dr/dt = 10 / (100π) = 1/(10π) cm/s</code>.</p>
            </div>
          }
        />
      </AccordionItem>
      
      <AccordionItem title="Dạng 4: Viết phương trình tiếp tuyến">
        <p className="text-justify">
          Đây là ứng dụng hình học trực tiếp nhất của đạo hàm. Ta sử dụng đạo hàm để tìm hệ số góc của tiếp tuyến với đồ thị hàm số tại một điểm, từ đó viết được phương trình của đường thẳng đó.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
             <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Tìm đạo hàm <code className="font-mono bg-slate-200 px-1 rounded">y' = f'(x)</code>.</li>
              <li><strong>Bước 2:</strong> Tính hệ số góc <code className="font-mono bg-slate-200 px-1 rounded">m = f'(x₀)</code> tại điểm <code className="font-mono bg-slate-200 px-1 rounded">x₀</code>.</li>
              <li><strong>Bước 3:</strong> Tìm tung độ <code className="font-mono bg-slate-200 px-1 rounded">y₀ = f(x₀)</code>.</li>
              <li><strong>Bước 4:</strong> Áp dụng công thức: <code className="font-mono bg-slate-200 px-1 rounded">y - y₀ = m(x - x₀)</code>.</li>
            </ul>
        </div>
        <PracticeProblem
          problem={<p>Viết phương trình tiếp tuyến của đồ thị hàm số <code className="font-mono bg-slate-200 px-1 rounded">y = x³ - 3x + 1</code> tại điểm có hoành độ <code className="font-mono bg-slate-200 px-1 rounded">x = 2</code>.</p>}
          solution={
            <div>
              <p>Đạo hàm: <code className="font-mono bg-slate-200 px-1 rounded">y' = 3x² - 3</code>.</p>
              <p>Hệ số góc tại x=2: <code className="font-mono bg-slate-200 px-1 rounded">m = y'(2) = 3(2)² - 3 = 9</code>.</p>
              <p>Tung độ tại x=2: <code className="font-mono bg-slate-200 px-1 rounded">y(2) = (2)³ - 3(2) + 1 = 3</code>.</p>
              <p>Phương trình tiếp tuyến: <code className="font-mono bg-slate-200 px-1 rounded">y - 3 = 9(x - 2)</code></p>
              <p><strong>Kết quả:</strong> <code className="font-mono bg-slate-200 px-1 rounded">y = 9x - 15</code>.</p>
            </div>
          }
        />
      </AccordionItem>

      <AccordionItem title="Dạng 5: Khảo sát và vẽ đồ thị hàm số">
        <p className="text-justify">
          Dạng bài tập này tổng hợp nhiều kiến thức, sử dụng đạo hàm cấp một để xác định tính đồng biến, nghịch biến và các điểm cực trị của hàm số, từ đó phác họa nên hình dáng đầy đủ của đồ thị.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
             <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Tìm tập xác định của hàm số.</li>
              <li><strong>Bước 2:</strong> Tính đạo hàm <code className="font-mono bg-slate-200 px-1 rounded">f'(x)</code>.</li>
              <li><strong>Bước 3:</strong> Giải phương trình <code className="font-mono bg-slate-200 px-1 rounded">f'(x) = 0</code> để tìm các điểm tới hạn.</li>
              <li><strong>Bước 4:</strong> Lập bảng biến thiên: xét dấu của <code className="font-mono bg-slate-200 px-1 rounded">f'(x)</code> để tìm các khoảng đồng biến (tăng) và nghịch biến (giảm).</li>
              <li><strong>Bước 5:</strong> Dựa vào bảng biến thiên để kết luận về các điểm cực đại, cực tiểu.</li>
              <li><strong>Bước 6:</strong> Tìm các điểm đặc biệt (giao với trục Ox, Oy), tiệm cận (nếu có) và vẽ đồ thị.</li>
            </ul>
        </div>
        <PracticeProblem
          problem={<p>Khảo sát sự biến thiên và tìm các điểm cực trị của hàm số <code className="font-mono bg-slate-200 px-1 rounded">y = x³ - 3x + 1</code>.</p>}
          solution={
            <div>
              <p>Tập xác định: D = R.</p>
              <p>Đạo hàm: <code className="font-mono bg-slate-200 px-1 rounded">y' = 3x² - 3</code>.</p>
              <p>Cho <code className="font-mono bg-slate-200 px-1 rounded">y' = 0 ⇔ 3x² - 3 = 0 ⇔ x = 1</code> hoặc <code className="font-mono bg-slate-200 px-1 rounded">x = -1</code>.</p>
              <p><strong>Bảng biến thiên:</strong></p>
              <ul className="list-disc list-inside ml-4">
                <li>Hàm số đồng biến trên các khoảng (-∞, -1) và (1, +∞).</li>
                <li>Hàm số nghịch biến trên khoảng (-1, 1).</li>
              </ul>
              <p><strong>Điểm cực trị:</strong></p>
              <ul className="list-disc list-inside ml-4">
                 <li>Hàm số đạt cực đại tại <code className="font-mono bg-slate-200 px-1 rounded">x = -1</code>, y<sub>CĐ</sub> = 3. Tọa độ điểm cực đại là (-1, 3).</li>
                 <li>Hàm số đạt cực tiểu tại <code className="font-mono bg-slate-200 px-1 rounded">x = 1</code>, y<sub>CT</sub> = -1. Tọa độ điểm cực tiểu là (1, -1).</li>
              </ul>
            </div>
          }
        />
      </AccordionItem>

      <AccordionItem title="Dạng 6: Xét tính lồi, lõm và tìm điểm uốn của đồ thị">
        <p className="text-justify">
          Đạo hàm cấp hai cho chúng ta biết về "độ cong" của đồ thị. Nếu đạo hàm cấp một cho biết hàm số đang tăng hay giảm, thì đạo hàm cấp hai cho biết hàm số đang tăng/giảm nhanh hơn hay chậm lại. Điểm mà tại đó đồ thị thay đổi độ cong (từ lồi sang lõm hoặc ngược lại) được gọi là điểm uốn.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
             <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Tìm tập xác định.</li>
              <li><strong>Bước 2:</strong> Tính đạo hàm cấp hai <code className="font-mono bg-slate-200 px-1 rounded">f''(x)</code>.</li>
              <li><strong>Bước 3:</strong> Giải phương trình <code className="font-mono bg-slate-200 px-1 rounded">f''(x) = 0</code> để tìm các điểm có khả năng là điểm uốn.</li>
              <li><strong>Bước 4:</strong> Lập bảng xét dấu của <code className="font-mono bg-slate-200 px-1 rounded">f''(x)</code>.</li>
              <li><strong>Bước 5:</strong> Kết luận:
                <ul className="list-disc list-inside ml-5">
                    <li>Trên khoảng <code className="font-mono bg-slate-200 px-1 rounded">f''(x) &gt; 0</code>, đồ thị lõm (hướng lên trên).</li>
                    <li>Trên khoảng <code className="font-mono bg-slate-200 px-1 rounded">f''(x) &lt; 0</code>, đồ thị lồi (hướng xuống dưới).</li>
                    <li>Điểm mà tại đó <code className="font-mono bg-slate-200 px-1 rounded">f''(x)</code> đổi dấu chính là điểm uốn.</li>
                </ul>
              </li>
            </ul>
        </div>
        <PracticeProblem
          problem={<p>Tìm các khoảng lồi, lõm và tọa độ điểm uốn của đồ thị hàm số <code className="font-mono bg-slate-200 px-1 rounded">y = x⁴ - 4x³ + 10</code>.</p>}
          solution={
            <div>
              <p>Tập xác định: D = R.</p>
              <p>Đạo hàm cấp một: <code className="font-mono bg-slate-200 px-1 rounded">y' = 4x³ - 12x²</code>.</p>
              <p>Đạo hàm cấp hai: <code className="font-mono bg-slate-200 px-1 rounded">y'' = 12x² - 24x</code>.</p>
              <p>Cho <code className="font-mono bg-slate-200 px-1 rounded">y'' = 0 ⇔ 12x(x - 2) = 0 ⇔ x = 0</code> hoặc <code className="font-mono bg-slate-200 px-1 rounded">x = 2</code>.</p>
              <p><strong>Bảng xét dấu y'':</strong></p>
              <ul className="list-disc list-inside ml-4">
                <li>Khoảng (-∞, 0): <code className="font-mono bg-slate-200 px-1 rounded">y'' &gt; 0</code> → Đồ thị lõm.</li>
                <li>Khoảng (0, 2): <code className="font-mono bg-slate-200 px-1 rounded">y'' &lt; 0</code> → Đồ thị lồi.</li>
                <li>Khoảng (2, +∞): <code className="font-mono bg-slate-200 px-1 rounded">y'' &gt; 0</code> → Đồ thị lõm.</li>
              </ul>
              <p><strong>Điểm uốn:</strong></p>
              <ul className="list-disc list-inside ml-4">
                 <li>Tại <code className="font-mono bg-slate-200 px-1 rounded">x = 0</code>, <code className="font-mono bg-slate-200 px-1 rounded">y = 10</code>. Tọa độ điểm uốn thứ nhất là (0, 10).</li>
                 <li>Tại <code className="font-mono bg-slate-200 px-1 rounded">x = 2</code>, <code className="font-mono bg-slate-200 px-1 rounded">y = 2⁴ - 4(2)³ + 10 = -6</code>. Tọa độ điểm uốn thứ hai là (2, -6).</li>
              </ul>
            </div>
          }
        />
      </AccordionItem>
      
      <AccordionItem title="Dạng 7: Tìm giá trị lớn nhất, nhỏ nhất của hàm số trên một đoạn">
        <p className="text-justify">
          Khác với tìm cực trị (chỉ mang tính "địa phương"), bài toán này yêu cầu tìm giá trị tuyệt đối lớn nhất (GTLN) và nhỏ nhất (GTNN) của hàm số trên một khoảng đóng <code className="font-mono bg-slate-200 px-1 rounded">[a, b]</code>. Điểm mấu chốt là GTLN/GTNN có thể xảy ra tại các điểm cực trị nằm trong đoạn đó, hoặc ngay tại hai đầu mút <code className="font-mono bg-slate-200 px-1 rounded">a</code> và <code className="font-mono bg-slate-200 px-1 rounded">b</code>.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
             <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Tính đạo hàm <code className="font-mono bg-slate-200 px-1 rounded">f'(x)</code>.</li>
              <li><strong>Bước 2:</strong> Tìm tất cả các điểm tới hạn (nghiệm của <code className="font-mono bg-slate-200 px-1 rounded">f'(x)=0</code> hoặc điểm làm <code className="font-mono bg-slate-200 px-1 rounded">f'(x)</code> không xác định) thuộc đoạn <code className="font-mono bg-slate-200 px-1 rounded">[a, b]</code>.</li>
              <li><strong>Bước 3:</strong> Tính giá trị của hàm số tại các điểm tới hạn tìm được ở bước 2 và tại hai đầu mút <code className="font-mono bg-slate-200 px-1 rounded">f(a), f(b)</code>.</li>
              <li><strong>Bước 4:</strong> So sánh tất cả các giá trị đã tính. Số lớn nhất là GTLN, số nhỏ nhất là GTNN trên đoạn <code className="font-mono bg-slate-200 px-1 rounded">[a, b]</code>.</li>
            </ul>
        </div>
        <PracticeProblem
          problem={<p>Tìm giá trị lớn nhất và nhỏ nhất của hàm số <code className="font-mono bg-slate-200 px-1 rounded">y = x³ - 3x + 1</code> trên đoạn <code className="font-mono bg-slate-200 px-1 rounded">[0, 3]</code>.</p>}
          solution={
            <div>
              <p>Hàm số đã cho liên tục trên đoạn [0, 3].</p>
              <p>Đạo hàm: <code className="font-mono bg-slate-200 px-1 rounded">y' = 3x² - 3</code>.</p>
              <p>Cho <code className="font-mono bg-slate-200 px-1 rounded">y' = 0 ⇔ x = 1</code> (thuộc [0, 3]) hoặc <code className="font-mono bg-slate-200 px-1 rounded">x = -1</code> (không thuộc [0, 3]).</p>
              <p>Ta tính các giá trị:</p>
              <ul className="list-disc list-inside ml-4">
                <li>Tại đầu mút trái: <code className="font-mono bg-slate-200 px-1 rounded">y(0) = 1</code>.</li>
                <li>Tại điểm tới hạn: <code className="font-mono bg-slate-200 px-1 rounded">y(1) = 1³ - 3(1) + 1 = -1</code>.</li>
                <li>Tại đầu mút phải: <code className="font-mono bg-slate-200 px-1 rounded">y(3) = 3³ - 3(3) + 1 = 19</code>.</li>
              </ul>
              {/* Fix: The literal curly braces were being interpreted as a JSX expression, causing a compile error. Wrapped in a string and a '<code>' tag for correct rendering and consistent styling. */}
              <p>So sánh các giá trị <code className="font-mono bg-slate-200 px-1 rounded">{'{1, -1, 19}'}</code>, ta thấy:</p>
              <p><strong>Kết quả:</strong></p>
               <ul className="list-disc list-inside ml-4">
                  <li>Giá trị lớn nhất của hàm số trên [0, 3] là 19, đạt được tại <code className="font-mono bg-slate-200 px-1 rounded">x = 3</code>.</li>
                  <li>Giá trị nhỏ nhất của hàm số trên [0, 3] là -1, đạt được tại <code className="font-mono bg-slate-200 px-1 rounded">x = 1</code>.</li>
              </ul>
            </div>
          }
        />
      </AccordionItem>

      <AccordionItem title="Dạng 8: Sử dụng quy tắc L'Hôpital để khử dạng vô định">
        <p className="text-justify">
          Quy tắc L'Hôpital là một công cụ cực kỳ mạnh mẽ để tính các giới hạn có dạng vô định như <code className="font-mono bg-slate-200 px-1 rounded">0/0</code> hoặc <code className="font-mono bg-slate-200 px-1 rounded">∞/∞</code>. Quy tắc này cho phép chúng ta lấy đạo hàm của tử số và mẫu số một cách riêng rẽ để tìm giới hạn một cách dễ dàng hơn.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
             <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Xác nhận giới hạn có dạng vô định <code className="font-mono bg-slate-200 px-1 rounded">0/0</code> hoặc <code className="font-mono bg-slate-200 px-1 rounded">∞/∞</code>. Đây là điều kiện tiên quyết để áp dụng quy tắc.</li>
              <li><strong>Bước 2:</strong> Lấy đạo hàm của tử số và đạo hàm của mẫu số một cách riêng biệt. <strong>Chú ý:</strong> Đây không phải là đạo hàm của một thương!</li>
              <li><strong>Bước 3:</strong> Tính giới hạn của tỉ số mới: <code className="font-mono bg-slate-200 px-1 rounded">lim [f'(x) / g'(x)]</code>.</li>
              <li><strong>Bước 4:</strong> Nếu giới hạn mới vẫn là dạng vô định, bạn có thể lặp lại quy tắc L'Hôpital cho đến khi tìm được kết quả.</li>
            </ul>
        </div>
        <PracticeProblem
          problem={<p>Sử dụng quy tắc L'Hôpital để tính giới hạn sau: <code className="font-mono bg-slate-200 px-1 rounded">lim(x→0) (eˣ - 1 - x) / x²</code>.</p>}
          solution={
            <div>
              <p>Khi <code className="font-mono bg-slate-200 px-1 rounded">x → 0</code>, ta có tử số là <code className="font-mono bg-slate-200 px-1 rounded">e⁰ - 1 - 0 = 0</code> và mẫu số là <code className="font-mono bg-slate-200 px-1 rounded">0² = 0</code>. Giới hạn có dạng vô định <code className="font-mono bg-slate-200 px-1 rounded">0/0</code>.</p>
              <p><strong>Áp dụng quy tắc L'Hôpital lần 1:</strong></p>
              <p><code className="font-mono bg-slate-200 px-1 rounded">lim(x→0) [ (eˣ - 1 - x)' / (x²)' ] = lim(x→0) (eˣ - 1) / (2x)</code></p>
              <p>Khi <code className="font-mono bg-slate-200 px-1 rounded">x → 0</code>, giới hạn mới vẫn có dạng <code className="font-mono bg-slate-200 px-1 rounded">0/0</code>.</p>
              <p><strong>Áp dụng quy tắc L'Hôpital lần 2:</strong></p>
              <p><code className="font-mono bg-slate-200 px-1 rounded">lim(x→0) [ (eˣ - 1)' / (2x)' ] = lim(x→0) eˣ / 2</code></p>
              <p>Thay <code className="font-mono bg-slate-200 px-1 rounded">x = 0</code> vào, ta được: <code className="font-mono bg-slate-200 px-1 rounded">e⁰ / 2 = 1/2</code>.</p>
              <p><strong>Kết quả:</strong> Giới hạn của biểu thức là <code className="font-mono bg-slate-200 px-1 rounded">1/2</code>.</p>
            </div>
          }
        />
      </AccordionItem>

      <AccordionItem title="Dạng 9: Xấp xỉ tuyến tính và vi phân">
        <p className="text-justify">
          Đây là một ứng dụng tinh tế của ý nghĩa tiếp tuyến. Chúng ta có thể sử dụng đường tiếp tuyến tại một điểm đã biết để ước tính (xấp xỉ) giá trị của hàm số tại các điểm lân cận. Phương pháp này cực kỳ hữu ích để tính nhẩm các giá trị phức tạp mà không cần máy tính.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
             <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Xác định hàm số <code className="font-mono bg-slate-200 px-1 rounded">f(x)</code> và điểm cần ước tính giá trị.</li>
              <li><strong>Bước 2:</strong> Chọn một điểm <code className="font-mono bg-slate-200 px-1 rounded">a</code> gần với điểm cần tính mà bạn có thể dễ dàng tính được <code className="font-mono bg-slate-200 px-1 rounded">f(a)</code> và <code className="font-mono bg-slate-200 px-1 rounded">f'(a)</code>.</li>
              <li><strong>Bước 3:</strong> Tính đạo hàm <code className="font-mono bg-slate-200 px-1 rounded">f'(x)</code>.</li>
              <li><strong>Bước 4:</strong> Áp dụng công thức xấp xỉ tuyến tính: <code className="font-mono bg-slate-200 px-1 rounded">L(x) = f(a) + f'(a)(x - a)</code>.</li>
              <li><strong>Bước 5:</strong> Thay giá trị vào và tính kết quả xấp xỉ.</li>
            </ul>
        </div>
        <PracticeProblem
          problem={<p>Sử dụng xấp xỉ tuyến tính để ước tính giá trị của <code className="font-mono bg-slate-200 px-1 rounded">√(9.1)</code>.</p>}
          solution={
            <div>
              <p>Ta cần ước tính <code className="font-mono bg-slate-200 px-1 rounded">f(9.1)</code> với hàm số <code className="font-mono bg-slate-200 px-1 rounded">f(x) = √x</code>.</p>
              <p>Chọn điểm <code className="font-mono bg-slate-200 px-1 rounded">a = 9</code> vì nó gần 9.1 và dễ tính căn bậc hai.</p>
              <p>Đạo hàm: <code className="font-mono bg-slate-200 px-1 rounded">f'(x) = 1 / (2√x)</code>.</p>
              <p>Tính các giá trị tại <code className="font-mono bg-slate-200 px-1 rounded">a = 9</code>:</p>
              <ul className="list-disc list-inside ml-4">
                  <li><code className="font-mono bg-slate-200 px-1 rounded">f(9) = √9 = 3</code>.</li>
                  <li><code className="font-mono bg-slate-200 px-1 rounded">f'(9) = 1 / (2√9) = 1/6</code>.</li>
              </ul>
              <p>Áp dụng công thức: <code className="font-mono bg-slate-200 px-1 rounded">f(x) ≈ f(a) + f'(a)(x - a)</code></p>
              <p><code className="font-mono bg-slate-200 px-1 rounded">√(9.1) ≈ f(9) + f'(9)(9.1 - 9)</code></p>
              <p><code className="font-mono bg-slate-200 px-1 rounded">√(9.1) ≈ 3 + (1/6)(0.1) = 3 + 1/60</code></p>
              <p><strong>Kết quả:</strong> <code className="font-mono bg-slate-200 px-1 rounded">√(9.1) ≈ 3 + 0.0166... ≈ 3.0167</code>.</p>
            </div>
          }
        />
      </AccordionItem>

      <AccordionItem title="Dạng 10: Đạo hàm của hàm ẩn">
        <p className="text-justify">
          Đôi khi, chúng ta gặp các phương trình không dễ dàng giải để tìm y theo x (ví dụ: <code className="font-mono bg-slate-200 px-1 rounded">x² + y² = 25</code>). Đạo hàm ẩn là kỹ thuật cho phép chúng ta tìm <code className="font-mono bg-slate-200 px-1 rounded">dy/dx</code> mà không cần phải giải phương trình đó trước. Ý tưởng cốt lõi là coi y là một hàm của x (<code className="font-mono bg-slate-200 px-1 rounded">y = y(x)</code>) và áp dụng Quy tắc Chuỗi (Chain Rule) mỗi khi lấy đạo hàm của một biểu thức chứa y.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
             <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Lấy đạo hàm hai vế của phương trình theo biến x.</li>
              <li><strong>Bước 2:</strong> Khi lấy đạo hàm của một số hạng chứa y, hãy nhân với <code className="font-mono bg-slate-200 px-1 rounded">dy/dx</code> (áp dụng Quy tắc Chuỗi). Ví dụ: đạo hàm của <code className="font-mono bg-slate-200 px-1 rounded">y²</code> là <code className="font-mono bg-slate-200 px-1 rounded">2y·(dy/dx)</code>.</li>
              <li><strong>Bước 3:</strong> Đưa tất cả các số hạng chứa <code className="font-mono bg-slate-200 px-1 rounded">dy/dx</code> về một vế, các số hạng còn lại về vế kia.</li>
              <li><strong>Bước 4:</strong> Đặt <code className="font-mono bg-slate-200 px-1 rounded">dy/dx</code> làm nhân tử chung.</li>
              <li><strong>Bước 5:</strong> Giải để tìm <code className="font-mono bg-slate-200 px-1 rounded">dy/dx</code>.</li>
            </ul>
        </div>
        <PracticeProblem
          problem={<p>Tìm <code className="font-mono bg-slate-200 px-1 rounded">dy/dx</code> cho phương trình <code className="font-mono bg-slate-200 px-1 rounded">x³ + y³ = 6xy</code>.</p>}
          solution={
            <div>
              <p>Lấy đạo hàm hai vế theo x: <code className="font-mono bg-slate-200 px-1 rounded">d/dx(x³ + y³) = d/dx(6xy)</code>.</p>
              <p>Vế trái: <code className="font-mono bg-slate-200 px-1 rounded">3x² + 3y²·(dy/dx)</code>.</p>
              <p>Vế phải (dùng Quy tắc Tích): <code className="font-mono bg-slate-200 px-1 rounded">6·y + 6x·(dy/dx)</code>.</p>
              <p>Phương trình trở thành: <code className="font-mono bg-slate-200 px-1 rounded">3x² + 3y²(dy/dx) = 6y + 6x(dy/dx)</code>.</p>
              <p>Nhóm các số hạng chứa (dy/dx): <code className="font-mono bg-slate-200 px-1 rounded">3y²(dy/dx) - 6x(dy/dx) = 6y - 3x²</code>.</p>
              <p>Đặt nhân tử chung: <code className="font-mono bg-slate-200 px-1 rounded">(dy/dx)(3y² - 6x) = 6y - 3x²</code>.</p>
              <p><strong>Kết quả:</strong> <code className="font-mono bg-slate-200 px-1 rounded">dy/dx = (6y - 3x²) / (3y² - 6x) = (2y - x²) / (y² - 2x)</code>.</p>
            </div>
          }
        />
      </AccordionItem>

      <AccordionItem title="Dạng 11: Đạo hàm Lôgarit">
        <p className="text-justify">
          Khi gặp các hàm số phức tạp có dạng <code className="font-mono bg-slate-200 px-1 rounded">y = u(x) ^ v(x)</code> (một hàm mũ một hàm) hoặc các tích/thương nhiều yếu tố, việc lấy đạo hàm trực tiếp có thể rất cồng kềnh. Đạo hàm lôgarit là một kỹ thuật thông minh giúp đơn giản hóa bài toán bằng cách lấy logarit tự nhiên (ln) hai vế trước khi lấy đạo hàm.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-4">
            <p className="font-semibold text-blue-800">Mẹo làm bài:</p>
             <ul className="list-disc list-inside space-y-1">
              <li><strong>Bước 1:</strong> Lấy logarit tự nhiên (ln) hai vế của phương trình: <code className="font-mono bg-slate-200 px-1 rounded">ln(y) = ln(f(x))</code>.</li>
              <li><strong>Bước 2:</strong> Sử dụng các tính chất của logarit để đơn giản hóa vế phải (ví dụ: <code className="font-mono bg-slate-200 px-1 rounded">ln(aᵇ) = b·ln(a)</code>).</li>
              <li><strong>Bước 3:</strong> Lấy đạo hàm ẩn hai vế theo x. Nhớ rằng đạo hàm của <code className="font-mono bg-slate-200 px-1 rounded">ln(y)</code> là <code className="font-mono bg-slate-200 px-1 rounded">(1/y)·(dy/dx)</code>.</li>
              <li><strong>Bước 4:</strong> Giải phương trình để tìm <code className="font-mono bg-slate-200 px-1 rounded">dy/dx</code>.</li>
              <li><strong>Bước 5:</strong> Thay thế <code className="font-mono bg-slate-200 px-1 rounded">y</code> bằng hàm số <code className="font-mono bg-slate-200 px-1 rounded">f(x)</code> ban đầu để có kết quả cuối cùng.</li>
            </ul>
        </div>
        <PracticeProblem
          problem={<p>Tìm đạo hàm của hàm số <code className="font-mono bg-slate-200 px-1 rounded">y = x^sin(x)</code>.</p>}
          solution={
            <div>
              <p>Đây là dạng <code className="font-mono bg-slate-200 px-1 rounded">u(x)^v(x)</code>, không thể dùng quy tắc lũy thừa hay mũ thông thường.</p>
              <p><strong>Bước 1 & 2:</strong> Lấy ln hai vế và đơn giản hóa.</p>
              <p><code className="font-mono bg-slate-200 px-1 rounded">ln(y) = ln(x^sin(x))</code> → <code className="font-mono bg-slate-200 px-1 rounded">ln(y) = sin(x) · ln(x)</code>.</p>
              <p><strong>Bước 3:</strong> Lấy đạo hàm hai vế theo x.</p>
              <p><code className="font-mono bg-slate-200 px-1 rounded">(1/y)·(dy/dx) = [cos(x)·ln(x)] + [sin(x)·(1/x)]</code> (dùng Quy tắc Tích cho vế phải).</p>
              <p><strong>Bước 4:</strong> Giải tìm dy/dx.</p>
              <p><code className="font-mono bg-slate-200 px-1 rounded">dy/dx = y · [cos(x)ln(x) + sin(x)/x]</code>.</p>
              <p><strong>Bước 5:</strong> Thay y lại.</p>
              <p><strong>Kết quả:</strong> <code className="font-mono bg-slate-200 px-1 rounded">dy/dx = x^sin(x) · [cos(x)ln(x) + sin(x)/x]</code>.</p>
            </div>
          }
        />
      </AccordionItem>
    </div>
  );
};

export default Section4_Exercises;