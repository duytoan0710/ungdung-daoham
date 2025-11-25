import React from 'react';

const Section3_Theory: React.FC = () => {
  return (
    <div className="space-y-12">
      <h2 className="text-3xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2">
        Lý thuyết cốt lõi
      </h2>
      <p className="text-lg text-slate-700 leading-relaxed text-justify">
        Để sử dụng đạo hàm hiệu quả, chúng ta cần nắm vững các khái niệm và tính chất nền tảng của nó, không phải qua những định nghĩa khô khan, mà qua việc hiểu rõ bản chất vấn đề.
      </p>

      <div>
        <h3 className="text-2xl font-semibold text-slate-800 mb-4">
          Định nghĩa chính thức (Qua giới hạn)
        </h3>
        <p className="text-slate-600 leading-relaxed mb-4 text-justify">
          Về bản chất, đạo hàm của một hàm số tại một điểm đo lường sự thay đổi "siêu nhỏ" của hàm số ngay tại điểm đó. Chúng ta tìm ra nó bằng cách tính tỉ lệ thay đổi trên một khoảng cực kỳ nhỏ (gọi là h), và sau đó cho khoảng đó tiến dần về 0.
        </p>
        <div className="bg-slate-100 p-6 rounded-lg text-center font-mono text-xl text-slate-800 shadow-inner">
          f'(x) = lim<sub>h→0</sub> (f(x+h) - f(x)) / h
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl font-semibold text-slate-800 mb-4">
          Hai ý nghĩa cốt lõi của Đạo hàm
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
                <h4 className="font-bold text-lg text-blue-800 mb-2">1. Hệ số góc của tiếp tuyến (Ý nghĩa hình học)</h4>
                <p className="text-slate-700 text-justify">Giá trị của đạo hàm tại một điểm <code className="bg-slate-200 px-1 rounded">f'(a)</code> chính là độ dốc (hệ số góc) của đường thẳng tiếp xúc với đồ thị hàm số <code className="bg-slate-200 px-1 rounded">y=f(x)</code> tại điểm đó. Nó cho chúng ta biết hướng và độ dốc của đồ thị ngay tại một khoảnh khắc.</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-lg">
                <h4 className="font-bold text-lg text-emerald-800 mb-2">2. Tốc độ thay đổi tức thời (Ý nghĩa vật lý)</h4>
                <p className="text-slate-700 text-justify">Đạo hàm cho biết tốc độ thay đổi của một đại lượng ngay tại một thời điểm nhất định. Ví dụ, nếu <code className="bg-slate-200 px-1 rounded">s(t)</code> là quãng đường, thì <code className="bg-slate-200 px-1 rounded">s'(t)</code> chính là vận tốc tức thời tại thời điểm t.</p>
            </div>
        </div>
      </div>
      
       <div>
        <h3 className="text-2xl font-semibold text-slate-800 mb-4">
          Các cách viết Đạo hàm (Ký hiệu)
        </h3>
        <p className="text-slate-600 leading-relaxed text-justify">
          Bạn sẽ gặp nhiều cách ký hiệu đạo hàm khác nhau, phổ biến nhất là:
        </p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-slate-700">
            <li><strong>Ký hiệu của Lagrange:</strong> <code className="bg-slate-200 px-1 rounded">f'(x)</code>, <code className="bg-slate-200 px-1 rounded">y'</code>. Gọn gàng và tiện lợi.</li>
            <li><strong>Ký hiệu của Leibniz:</strong> <code className="bg-slate-200 px-1 rounded">dy/dx</code>, <code className="bg-slate-200 px-1 rounded">d/dx(f(x))</code>. Thể hiện rõ đạo hàm được lấy theo biến nào, rất hữu ích trong các bài toán phức tạp.</li>
        </ul>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-lg">
        <h3 className="font-bold text-xl text-amber-800 mb-4">Các quy tắc tính đạo hàm cơ bản</h3>
        <div className="space-y-4">
            <div>
                <p><strong>Quy tắc Lũy thừa:</strong> Đạo hàm của <code className="font-mono">xⁿ</code> là <code className="font-mono">n·xⁿ⁻¹</code>.</p>
                <p className="text-sm text-slate-600 pl-4"><i>Ví dụ: Đạo hàm của <code className="font-mono">x³</code> là <code className="font-mono">3x²</code>.</i></p>
            </div>
            <div>
                <p><strong>Quy tắc Tổng/Hiệu:</strong> <code className="font-mono">(u ± v)' = u' ± v'</code>.</p>
                <p className="text-sm text-slate-600 pl-4"><i>Ví dụ: Đạo hàm của <code className="font-mono">x² + sin(x)</code> là <code className="font-mono">2x + cos(x)</code>.</i></p>
            </div>
             <div>
                <p><strong>Quy tắc Tích (Product Rule):</strong> <code className="font-mono">(uv)' = u'v + uv'</code>.</p>
                <p className="text-sm text-slate-600 pl-4"><i>Ví dụ: Đạo hàm của <code className="font-mono">x²·sin(x)</code> là <code className="font-mono">(2x)·sin(x) + x²·cos(x)</code>.</i></p>
            </div>
            <div>
                <p><strong>Quy tắc Thương (Quotient Rule):</strong> <code className="font-mono">(u/v)' = (u'v - uv') / v²</code>.</p>
                <p className="text-sm text-slate-600 pl-4"><i>Ví dụ: Đạo hàm của <code className="font-mono">x/sin(x)</code> là <code className="font-mono">(1·sin(x) - x·cos(x)) / sin²(x)</code>.</i></p>
            </div>
            <div>
                <p><strong>Quy tắc Chuỗi (Chain Rule):</strong> Dùng cho hàm hợp, <code className="font-mono">[f(g(x))]' = f'(g(x)) · g'(x)</code>.</p>
                <p className="text-sm text-slate-600 pl-4"><i>Ví dụ: Đạo hàm của <code className="font-mono">sin(x²)</code> là <code className="font-mono">cos(x²) · 2x</code>.</i></p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Section3_Theory;