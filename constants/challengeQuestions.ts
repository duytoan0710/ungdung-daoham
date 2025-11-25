import React from 'react';

export interface ChallengeQuestion {
  id: number;
  question: React.ReactNode;
  options: string[];
  correctAnswerIndex: number;
  explanation: React.ReactNode;
}

// Fix: Convert JSX to React.createElement calls to be compatible with a .ts file extension.
export const CHALLENGE_QUESTIONS: ChallengeQuestion[] = [
  {
    id: 1,
    question: React.createElement('p', null, 'Tìm đạo hàm của hàm số ', React.createElement('code', { className: "font-mono bg-slate-200 px-1 rounded" }, 'f(x) = x⁵ + 3x² - 7'), '.'),
    options: [
      "f'(x) = 5x⁴ + 6x",
      "f'(x) = 5x⁴ + 6x - 7",
      "f'(x) = x⁶/6 + x³ - 7x",
      "f'(x) = 4x⁵ + 2x",
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('p', null, 'Áp dụng quy tắc lũy thừa ', React.createElement('code', { className: "font-mono" }, "(xⁿ)' = nxⁿ⁻¹"), '. Đạo hàm của x⁵ là 5x⁴. Đạo hàm của 3x² là 3·(2x) = 6x. Đạo hàm của hằng số -7 là 0. Cộng lại ta được 5x⁴ + 6x.'),
  },
  {
    id: 2,
    question: React.createElement('p', null, 'Hệ số góc của tiếp tuyến với đồ thị hàm số ', React.createElement('code', { className: "font-mono bg-slate-200 px-1 rounded" }, 'y = x² - 4x + 1'), ' tại điểm ', React.createElement('code', { className: "font-mono bg-slate-200 px-1 rounded" }, 'x = 3'), ' là bao nhiêu?'),
    options: [
      '2',
      '-2',
      '3',
      '9',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('p', null, "Hệ số góc của tiếp tuyến chính là giá trị của đạo hàm tại điểm đó. Ta có y' = 2x - 4. Thay x = 3 vào, ta được y'(3) = 2(3) - 4 = 2."),
  },
  {
    id: 3,
    question: 'Để tìm giá trị nhỏ nhất hoặc lớn nhất của một hàm số f(x), bước đầu tiên quan trọng nhất là gì?',
    options: [
      'Vẽ đồ thị hàm số.',
      'Tính f(0).',
      "Tìm đạo hàm f'(x) và giải phương trình f'(x) = 0.",
      "Tìm đạo hàm cấp hai f''(x).",
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, 'Để tìm các điểm cực trị (cực đại hoặc cực tiểu), chúng ta cần tìm các "điểm tới hạn" (critical points). Đây là những điểm mà tại đó độ dốc của tiếp tuyến bằng 0, tức là đạo hàm f\'(x) = 0.'),
  },
  {
    id: 4,
    question: "Nếu s(t) là hàm biểu thị quãng đường của một chiếc xe theo thời gian t, thì s'(t) biểu thị cho đại lượng nào?",
    options: [
      'Vị trí của xe.',
      'Gia tốc tức thời của xe.',
      'Quãng đường trung bình.',
      'Vận tốc tức thời của xe.',
    ],
    correctAnswerIndex: 3,
    explanation: React.createElement('p', null, 'Đạo hàm của hàm quãng đường theo thời gian chính là định nghĩa của vận tốc tức thời. Nó đo lường tốc độ thay đổi của vị trí tại một thời điểm cụ thể.'),
  },
  {
    id: 5,
    question: React.createElement('p', null, 'Sử dụng Quy tắc Chuỗi (Chain Rule), tìm đạo hàm của hàm số ', React.createElement('code', { className: "font-mono bg-slate-200 px-1 rounded" }, 'f(x) = cos(3x)'), '.'),
    options: [
      "-sin(3x)",
      "-3sin(3x)",
      "3cos(3x)",
      "sin(3x)",
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, 'Áp dụng Quy tắc Chuỗi: [f(g(x))]’ = f’(g(x)) · g’(x). Ở đây, hàm ngoài là cos(u) có đạo hàm là -sin(u), và hàm trong là 3x có đạo hàm là 3. Vậy, kết quả là -sin(3x) · 3 = -3sin(3x).'),
  },
  {
    id: 6,
    question: React.createElement('p', null, 'Sử dụng Quy tắc Tích (Product Rule), tìm đạo hàm của hàm số ', React.createElement('code', { className: "font-mono bg-slate-200 px-1 rounded" }, 'f(x) = x²sin(x)'), '.'),
    options: [
      "2xcos(x)",
      "2xsin(x) - x²cos(x)",
      "2xsin(x) + x²cos(x)",
      "x²cos(x) + 2sin(x)",
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Áp dụng Quy tắc Tích: (uv)’ = u’v + uv’. Đặt u = x² → u’ = 2x. Đặt v = sin(x) → v’ = cos(x). Thay vào công thức, ta được: (2x)sin(x) + x²cos(x)."),
  },
  {
    id: 7,
    question: React.createElement('p', null, 'Lợi nhuận P(x) (đơn vị: triệu đồng) từ việc sản xuất x sản phẩm được cho bởi hàm số ', React.createElement('code', { className: "font-mono bg-slate-200 px-1 rounded" }, 'P(x) = -x² + 80x - 200'), '. Cần sản xuất bao nhiêu sản phẩm để lợi nhuận là tối đa?'),
    options: [
      "20 sản phẩm",
      "80 sản phẩm",
      "40 sản phẩm",
      "Không thể xác định",
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Để tối đa hóa lợi nhuận, ta tìm đạo hàm và cho nó bằng 0. Ta có P'(x) = -2x + 80. Giải phương trình -2x + 80 = 0, ta được x = 40. Đây chính là số sản phẩm cần sản xuất để lợi nhuận đạt cực đại."),
  },
  {
    id: 8,
    question: React.createElement('p', null, 'Nếu đạo hàm cấp hai ', React.createElement('code', { className: "font-mono bg-slate-200 px-1 rounded" }, "f''(x) < 0"), ' trên một khoảng, điều này cho biết gì về đồ thị của hàm số ', React.createElement('code', { className: "font-mono bg-slate-200 px-1 rounded" }, "f(x)"), ' trên khoảng đó?'),
    options: [
      'Đồ thị đang tăng.',
      'Đồ thị đang giảm.',
      'Đồ thị lồi (hướng xuống dưới).',
      'Đồ thị lõm (hướng lên trên).',
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Dấu của đạo hàm cấp hai cho biết độ cong của đồ thị. Khi f''(x) < 0, độ dốc của tiếp tuyến (tức là f'(x)) đang giảm. Điều này có nghĩa là đồ thị có dạng lồi (cong xuống, giống hình quả đồi úp ngược)."),
  },
  {
    id: 9,
    question: React.createElement('p', null, 'Một chiếc thang dài 5m đang dựa vào một bức tường thẳng đứng. Chân thang bị kéo ra xa khỏi tường với tốc độ không đổi 2 m/s. Khi chân thang cách tường 3m thì đỉnh thang trượt xuống với tốc độ bao nhiêu?'),
    options: [
      '1.5 m/s',
      '2 m/s',
      '0.75 m/s',
      '2.5 m/s',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('div', null, React.createElement('p', null, 'Gọi x là khoảng cách từ chân thang đến tường, y là chiều cao của đỉnh thang trên tường. Theo định lý Pythagoras, ta có: ', React.createElement('code', { className: 'font-mono' }, 'x² + y² = 5²'), '.'), React.createElement('p', null, 'Lấy đạo hàm hai vế theo thời gian t: ', React.createElement('code', { className: 'font-mono' }, '2x(dx/dt) + 2y(dy/dt) = 0'), '.'), React.createElement('p', null, 'Khi x = 3m, ta có y = √(5² - 3²) = 4m. Ta được cho dx/dt = 2 m/s.'), React.createElement('p', null, 'Thay số: ', React.createElement('code', { className: 'font-mono' }, '2(3)(2) + 2(4)(dy/dt) = 0'), ' ⇒ ', React.createElement('code', { className: 'font-mono' }, '12 + 8(dy/dt) = 0'), '.'), React.createElement('p', null, 'Giải ra ta được dy/dt = -12/8 = -1.5 m/s. Dấu âm cho thấy đỉnh thang đang trượt xuống. Vậy tốc độ là 1.5 m/s.'))
  },
  {
    id: 10,
    question: React.createElement('p', null, "Tính giới hạn sau bằng quy tắc L'Hôpital: ", React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'lim(x→0) sin(x) / x'), '.'),
    options: [
      '0',
      '1',
      '∞',
      'Không tồn tại',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, "Khi x → 0, giới hạn có dạng vô định 0/0. Áp dụng quy tắc L'Hôpital, ta lấy đạo hàm của tử và mẫu: ", React.createElement('code', { className: 'font-mono' }, "lim(x→0) [sin(x)]' / [x]' = lim(x→0) cos(x) / 1"), '. Thay x = 0 vào, ta được cos(0)/1 = 1.')
  },
  {
    id: 11,
    question: React.createElement('p', null, 'Cho phương trình đường tròn ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'x² + y² = 25'), '. Tìm ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'dy/dx'), ' tại điểm (3, 4).'),
    options: [
      '3/4',
      '-3/4',
      '4/3',
      '-4/3',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, 'Sử dụng đạo hàm ẩn, lấy đạo hàm hai vế theo x: ', React.createElement('code', { className: 'font-mono' }, '2x + 2y·(dy/dx) = 0'), '. Suy ra ', React.createElement('code', { className: 'font-mono' }, 'dy/dx = -x/y'), '. Tại điểm (3, 4), ta có ', React.createElement('code', { className: 'font-mono' }, 'dy/dx = -3/4'), '.')
  },
  {
    id: 12,
    question: React.createElement('p', null, 'Sử dụng xấp xỉ tuyến tính tại ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'a = 4'), ' để ước tính giá trị của ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, '√4.1'), '.'),
    options: [
      '2.05',
      '2.1',
      '2.025',
      '2.005',
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('div', null, React.createElement('p', null, "Công thức xấp xỉ tuyến tính là L(x) = f(a) + f'(a)(x-a)."), React.createElement('p', null, 'Với f(x) = √x và a = 4, ta có: f(4) = 2. Đạo hàm là f\'(x) = 1/(2√x), vậy f\'(4) = 1/4 = 0.25.'), React.createElement('p', null, 'Thay vào công thức: √4.1 ≈ 2 + 0.25(4.1 - 4) = 2 + 0.25(0.1) = 2 + 0.025 = 2.025.'))
  },
  {
    id: 13,
    question: React.createElement('p', null, 'Một người nông dân muốn rào một khu đất hình chữ nhật có diện tích 1800 m² và giáp với một con sông. Chỉ có ba cạnh cần rào. Kích thước của khu đất (rộng x dài) để chiều dài hàng rào là nhỏ nhất là bao nhiêu? (cạnh rộng vuông góc với sông).'),
    options: [
      '20m x 90m',
      '40m x 45m',
      '30m x 60m',
      '10m x 180m',
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('div', null, React.createElement('p', null, 'Gọi x là chiều rộng (cạnh vuông góc với sông) và y là chiều dài (cạnh song song với sông).'), React.createElement('p', null, 'Diện tích: ', React.createElement('code', {className: 'font-mono'}, 'xy = 1800'), ' => ', React.createElement('code', {className: 'font-mono'}, 'y = 1800/x'), '.'), React.createElement('p', null, 'Chu vi hàng rào: ', React.createElement('code', {className: 'font-mono'}, 'L(x) = 2x + y = 2x + 1800/x'), '.'), React.createElement('p', null, 'Để tối thiểu hóa L, ta tìm đạo hàm: ', React.createElement('code', {className: 'font-mono'}, "L'(x) = 2 - 1800/x²"), '.'), React.createElement('p', null, "Cho L'(x) = 0 => ", React.createElement('code', {className: 'font-mono'}, '2x² = 1800'), ' => ', React.createElement('code', {className: 'font-mono'}, 'x² = 900'), ' => ', React.createElement('code', {className: 'font-mono'}, 'x = 30m'), '.'), React.createElement('p', null, 'Từ đó, ', React.createElement('code', {className: 'font-mono'}, 'y = 1800/30 = 60m'), '. Kích thước tối ưu là 30m x 60m.'))
  },
  {
    id: 14,
    question: React.createElement('p', null, 'Nếu bạn biết rằng trên khoảng (a, b), ', React.createElement('code', { className: 'font-mono' }, "f'(x) > 0"), ' và ', React.createElement('code', { className: 'font-mono' }, "f''(x) < 0"), ', bạn có thể kết luận gì về đồ thị của hàm số ', React.createElement('code', { className: 'font-mono' }, "f(x)"), ' trên khoảng đó?'),
    options: [
      'Đang tăng và lồi (cong xuống).',
      'Đang tăng và lõm (cong lên).',
      'Đang giảm và lồi (cong xuống).',
      'Đang giảm và lõm (cong lên).',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('p', null, React.createElement('code', { className: 'font-mono' }, "f'(x) > 0"), ' có nghĩa là hàm số đang đồng biến (tăng). ', React.createElement('code', { className: 'font-mono' }, "f''(x) < 0"), ' có nghĩa là đồ thị hàm số lồi (cong xuống dưới, giống như một ngọn đồi). Do đó, hàm số đang tăng với tốc độ chậm dần.')
  },
  {
    id: 15,
    question: React.createElement('p', null, 'Tìm đạo hàm của hàm số ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'f(x) = eˣ · tan(x)'), '.'),
    options: [
      'eˣ · sec²(x)',
      'eˣ · tan(x) + eˣ · sec²(x)',
      'eˣ · sec²(x) - eˣ · tan(x)',
      'eˣ + sec²(x)',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, 'Sử dụng Quy tắc Tích (uv)\' = u\'v + uv\'. Đặt ', React.createElement('code', {className: 'font-mono'}, 'u = e^x'), ' → ', React.createElement('code', {className: 'font-mono'}, "u' = e^x"), '. Đặt ', React.createElement('code', {className: 'font-mono'}, 'v = tan(x)'), ' → ', React.createElement('code', {className: 'font-mono'}, "v' = sec²(x)"), ". Vậy, đạo hàm là ", React.createElement('code', {className: 'font-mono'}, "(e^x)·tan(x) + e^x·sec²(x)"), '.')
  },
  {
    id: 16,
    question: React.createElement('p', null, 'Đạo hàm của hàm số ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'f(x) = |x|'), ' (giá trị tuyệt đối của x) tại điểm ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'x = 0'), ' là gì?'),
    options: [
      '0',
      '1',
      '-1',
      'Không tồn tại',
    ],
    correctAnswerIndex: 3,
    explanation: React.createElement('p', null, 'Đồ thị của hàm ', React.createElement('code', { className: 'font-mono' }, 'f(x) = |x|'), ' có một "góc nhọn" tại x = 0. Đạo hàm từ bên trái (khi x<0) là -1, trong khi đạo hàm từ bên phải (khi x>0) là 1. Vì giới hạn của tỉ số gia từ hai phía không bằng nhau, nên đạo hàm tại x = 0 không tồn tại. Một hàm số phải "trơn" tại một điểm để có đạo hàm tại đó.')
  },
  {
    id: 17,
    question: React.createElement('p', null, 'Nếu đồ thị của đạo hàm ', React.createElement('code', { className: 'font-mono' }, "f'(x)"), ' nằm phía trên trục hoành trên một khoảng (a, b), điều này có nghĩa là gì về hàm số ', React.createElement('code', { className: 'font-mono' }, "f(x)"), ' trên khoảng đó?'),
    options: [
      "f(x) là một hằng số.",
      "f(x) đang nghịch biến (giảm).",
      "f(x) đang đồng biến (tăng).",
      "f(x) đạt cực đại.",
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Khi đồ thị của f'(x) nằm phía trên trục hoành, điều đó có nghĩa là f'(x) > 0. Dấu của đạo hàm cấp một cho biết sự biến thiên của hàm số gốc. Nếu đạo hàm dương, hàm số đó đang đồng biến (tăng)."),
  },
  {
    id: 18,
    question: React.createElement('p', null, 'Tìm đạo hàm của hàm số ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'f(x) = √(x² + 9)'), '.'),
    options: [
      "1 / (2√(x² + 9))",
      "x / √(x² + 9)",
      "2x / √(x² + 9)",
      "x",
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('div', null, React.createElement('p', null, "Sử dụng Quy tắc Chuỗi. Hàm ngoài là ", React.createElement('code', {className: 'font-mono'}, "√u"), " có đạo hàm là ", React.createElement('code', {className: 'font-mono'}, "1/(2√u)"), ". Hàm trong là ", React.createElement('code', {className: 'font-mono'}, "u = x² + 9"), " có đạo hàm là ", React.createElement('code', {className: 'font-mono'}, "2x"), ". "), React.createElement('p', null, "Kết hợp lại, ta được ", React.createElement('code', {className: 'font-mono'}, "[1 / (2√(x² + 9))] * 2x = x / √(x² + 9)"), "."))
  },
  {
    id: 19,
    question: React.createElement('p', null, 'Tốc độ thay đổi của diện tích một hình tròn (', React.createElement('code', { className: 'font-mono' }, 'A = πr²'), ') theo bán kính r khi r = 5 là bao nhiêu?'),
    options: [
      "5π",
      "25π",
      "10π",
      "π",
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Tốc độ thay đổi của diện tích theo bán kính chính là đạo hàm dA/dr. Ta có A(r) = πr². Lấy đạo hàm theo r, ta được A'(r) = 2πr. Thay r = 5 vào, ta được A'(5) = 2π(5) = 10π.")
  },
  {
    id: 20,
    question: React.createElement('p', null, 'Phát biểu nào sau đây là đúng?'),
    options: [
      "Nếu một hàm số liên tục tại một điểm, thì nó có đạo hàm tại điểm đó.",
      "Nếu một hàm số có đạo hàm tại một điểm, thì nó liên tục tại điểm đó.",
      "Tính liên tục và tính khả vi là hai khái niệm không liên quan.",
      "Một hàm số có thể có đạo hàm tại một điểm mà không cần xác định tại điểm đó.",
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, 'Tính khả vi là một điều kiện mạnh hơn tính liên tục. Một hàm số phải liên tục tại một điểm để có thể có đạo hàm tại đó (đồ thị phải liền mạch). Tuy nhiên, điều ngược lại không đúng; một hàm số có thể liên tục nhưng không có đạo hàm (ví dụ: hàm f(x) = |x| tại x=0 có góc nhọn).')
  },
  {
    id: 21,
    question: React.createElement('p', null, 'Tìm phương trình đường pháp tuyến (đường thẳng vuông góc với tiếp tuyến) của đồ thị hàm số ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'y = x³'), ' tại điểm ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'x = 1'), '.'),
    options: [
      'y = -1/3 x + 4/3',
      'y = 3x - 2',
      'y = 1/3 x + 2/3',
      'y = -3x + 4',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('div', null, React.createElement('p', null, 'Bước 1: Tìm điểm. Tại x=1, y = 1³ = 1. Điểm là (1, 1).'), React.createElement('p', null, "Bước 2: Tìm hệ số góc tiếp tuyến. y' = 3x². Tại x=1, m_tiếp_tuyến = 3(1)² = 3."), React.createElement('p', null, "Bước 3: Tìm hệ số góc pháp tuyến. m_pháp_tuyến = -1 / m_tiếp_tuyến = -1/3."), React.createElement('p', null, 'Bước 4: Viết phương trình. y - 1 = (-1/3)(x - 1) => y = -1/3 x + 1/3 + 1 => y = -1/3 x + 4/3.'))
  },
  {
    id: 22,
    question: React.createElement('p', null, 'Cho hàm số ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'f(x) = x²'), ' trên đoạn [0, 2]. Theo Định lý Giá trị Trung bình, tồn tại một số c trong (0, 2) sao cho ', React.createElement('code', { className: 'font-mono' }, "f'(c)"), ' bằng bao nhiêu?'),
    options: [
      '0',
      '1',
      '2',
      '4',
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Định lý Giá trị Trung bình phát biểu rằng f'(c) = [f(b) - f(a)] / (b - a). Ở đây, a=0, b=2. Ta có f(2) = 2² = 4 và f(0) = 0² = 0. Do đó, f'(c) = (4 - 0) / (2 - 0) = 2. Đây là tốc độ thay đổi trung bình của hàm số trên đoạn đó.")
  },
  {
    id: 23,
    question: React.createElement('p', null, 'Một lon hình trụ có nắp cần có thể tích là 1000 cm³. Bán kính đáy (r) của lon phải bằng bao nhiêu để tổng diện tích bề mặt (vật liệu) là nhỏ nhất?'),
    options: [
      '³√(500/π)',
      '√(500/π)',
      '10 cm',
      '³√(1000/π)',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('div', null, React.createElement('p', null, "Thể tích: V = πr²h = 1000 => h = 1000/(πr²)."), React.createElement('p', null, "Diện tích bề mặt: A = 2πr² (hai đáy) + 2πrh (thân)."), React.createElement('p', null, "Thay h vào A: A(r) = 2πr² + 2πr(1000/(πr²)) = 2πr² + 2000/r."), React.createElement('p', null, "Lấy đạo hàm: A'(r) = 4πr - 2000/r². Cho A'(r) = 0 => 4πr³ = 2000 => r³ = 500/π. Vậy r = ³√(500/π)."))
  },
  {
    id: 24,
    question: React.createElement('p', null, 'Nếu đồ thị của đạo hàm ', React.createElement('code', { className: 'font-mono' }, "f'(x)"), ' đang đi xuống (nghịch biến) trên một khoảng, điều này có nghĩa là gì về hàm số gốc ', React.createElement('code', { className: 'font-mono' }, "f(x)"), ' trên khoảng đó?'),
    options: [
      'f(x) đang nghịch biến.',
      'f(x) có một điểm uốn.',
      'f(x) lồi (cong xuống).',
      'f(x) lõm (cong lên).',
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Nếu đồ thị f'(x) đang đi xuống, điều đó có nghĩa là đạo hàm của nó, tức là f''(x), mang giá trị âm (f''(x) < 0). Dấu của đạo hàm cấp hai cho biết độ cong của hàm số gốc. Khi f''(x) < 0, hàm số f(x) là lồi (cong xuống).")
  },
  {
    id: 25,
    question: React.createElement('p', null, 'Tìm đạo hàm của hàm số ', React.createElement('code', { className: "font-mono bg-slate-200 px-1 rounded" }, 'g(x) = ∫[từ 2 đến x] (t² + 1) dt'), '.'),
    options: [
      'g\'(x) = x² + 1',
      'g\'(x) = 2x',
      'g\'(x) = (x³/3) + x',
      'g\'(x) = (x³/3) + x - 14/3',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('p', null, "Theo Định lý Cơ bản của Giải tích, Phần 1, nếu ", React.createElement('code', {className: 'font-mono'}, 'g(x) = ∫[từ a đến x] f(t) dt'), ", thì ", React.createElement('code', {className: 'font-mono'}, "g'(x) = f(x)"), ". Trong trường hợp này, ", React.createElement('code', {className: 'font-mono'}, "f(t) = t² + 1"), ", do đó ", React.createElement('code', {className: 'font-mono'}, "g'(x) = x² + 1"), ".")
  },
  {
    id: 26,
    question: React.createElement('p', null, 'Một cửa sổ có dạng hình chữ nhật bên dưới và nửa hình tròn bên trên. Nếu chu vi của toàn bộ cửa sổ là 10 mét, bán kính ', React.createElement('code', { className: 'font-mono' }, 'r'), ' của nửa hình tròn phải bằng bao nhiêu để diện tích cửa sổ là lớn nhất?'),
    options: [
      'r = 10 / (4 + π)',
      'r = 5 / (2 + π)',
      'r = 10 / π',
      'r = 5',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('div', null, React.createElement('p', null, 'Lập phương trình chu vi và diện tích. Biểu diễn diện tích dưới dạng hàm số của bán kính r. Tìm đạo hàm của hàm diện tích và cho nó bằng không để tìm điểm tới hạn giúp tối đa hóa diện tích.'), React.createElement('p', null, 'Chu vi: ', React.createElement('code', {className: 'font-mono'}, 'P = 2r + 2h + πr = 10'), '. Diện tích: ', React.createElement('code', {className: 'font-mono'}, 'A = 2rh + (1/2)πr²'), '.'), React.createElement('p', null, 'Rút h từ P và thế vào A, ta được ', React.createElement('code', {className: 'font-mono'}, 'A(r) = 10r - r²(2 + π/2)'), '. Lấy đạo hàm ', React.createElement('code', {className: 'font-mono'}, "A'(r) = 10 - r(4 + π)"), ". Cho A'(r) = 0, ta có ", React.createElement('code', {className: 'font-mono'}, 'r = 10 / (4 + π)'), '.'))
  },
  {
    id: 27,
    question: React.createElement('p', null, 'Tìm hoành độ điểm uốn của đồ thị hàm số ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'f(x) = x · eˣ'), '.'),
    options: [
      'x = -1',
      'x = 0',
      'x = -2',
      'x = 1',
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Để tìm điểm uốn, ta tìm nơi độ cong thay đổi, xảy ra khi đạo hàm cấp hai f''(x) bằng không và đổi dấu. Tính f'(x) bằng quy tắc tích, sau đó tính f''(x). Giải phương trình f''(x) = 0 để tìm hoành độ. ", React.createElement('code', {className: 'font-mono'}, "f'(x) = eˣ(1 + x)"), ". ", React.createElement('code', {className: 'font-mono'}, "f''(x) = eˣ(x + 2)"), ". Cho f''(x) = 0, ta được x = -2.")
  },
  {
    id: 28,
    question: React.createElement('p', null, 'Một vật dao động điều hòa có li độ được cho bởi phương trình ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'x(t) = 5cos(2t)'), '. Vận tốc cực đại của vật là bao nhiêu?'),
    options: [
      '5',
      '2',
      '10',
      '2.5',
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Vận tốc là đạo hàm của li độ theo thời gian. ", React.createElement('code', {className: 'font-mono'}, "v(t) = x'(t) = d/dt(5cos(2t)) = -10sin(2t)"), ". Giá trị lớn nhất của hàm sin(u) là 1 và nhỏ nhất là -1. Do đó, vận tốc cực đại (về độ lớn) là ", React.createElement('code', {className: 'font-mono'}, "|-10 * (±1)| = 10"), ".")
  },
  {
    id: 29,
    question: React.createElement('p', null, 'Diện tích lớn nhất của một hình chữ nhật có thể được nội tiếp trong một nửa hình tròn có bán kính 4 là bao nhiêu?'),
    options: [
      '8',
      '16√2',
      '16',
      '32',
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('div', null, React.createElement('p', null, 'Đặt nửa hình tròn là y = √(16 - x²). Một góc của hình chữ nhật nằm trên nửa hình tròn tại (x, y). Chiều rộng của hình chữ nhật là 2x, chiều cao là y.'), React.createElement('p', null, 'Diện tích A(x) = 2x · √(16 - x²).'), React.createElement('p', null, "Để tối đa hóa A, ta tìm đạo hàm A'(x) và cho bằng 0. A'(x) = (32 - 4x²) / √(16 - x²)."), React.createElement('p', null, "A'(x) = 0 khi 32 - 4x² = 0, suy ra x² = 8, hay x = 2√2."), React.createElement('p', null, "Diện tích lớn nhất là A(2√2) = 2(2√2) · √(16 - 8) = 4√2 · √8 = 16."))
  },
  {
    id: 30,
    question: React.createElement('p', null, 'Một bể nước hình nón ngược có bán kính đáy 2m và chiều cao 4m. Nước được bơm vào bể với tốc độ 2 m³/phút. Tốc độ dâng lên của mực nước khi nước sâu 3m là bao nhiêu?'),
    options: [
      '8 / (9π) m/phút',
      '9 / (8π) m/phút',
      '2 / (3π) m/phút',
      '1 m/phút',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('div', null, React.createElement('p', null, 'Thể tích nón V = (1/3)πr²h. Do đồng dạng, r/h = 2/4 nên r = h/2.'), React.createElement('p', null, 'Thay vào V, ta có V = (1/12)πh³. Lấy đạo hàm theo thời gian t: dV/dt = (1/4)πh²(dh/dt).'), React.createElement('p', null, 'Ta có dV/dt = 2 và h = 3. Thay số: 2 = (1/4)π(3)²(dh/dt) = (9π/4)(dh/dt).'), React.createElement('p', null, 'Suy ra dh/dt = 8 / (9π) m/phút.'))
  },
  {
    id: 31,
    question: React.createElement('p', null, "Nếu đồ thị của đạo hàm f'(x) có một điểm cực đại địa phương tại x = c, điều này có nghĩa là gì về hàm số gốc f(x) tại x = c?"),
    options: [
      'f(x) có một điểm cực đại.',
      'f(x) có một điểm cực tiểu.',
      'f(x) có một điểm uốn.',
      'f(x) bằng không.',
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Khi f'(x) có một điểm cực đại, đạo hàm của nó, tức là f''(x), bằng 0 tại điểm đó và đổi dấu từ dương sang âm. Một điểm mà tại đó f''(x) đổi dấu chính là một điểm uốn của đồ thị f(x).")
  },
  {
    id: 32,
    question: React.createElement('p', null, 'Hàm số f(x) = x³ - x thỏa mãn các điều kiện của Định lý Rolle trên đoạn [-1, 1]. Giá trị c trong (-1, 1) nào thỏa mãn kết luận của định lý?'),
    options: [
      'c = 0',
      'c = ±1/√3',
      'c = ±√3',
      'c = 1/3',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, "Định lý Rolle đảm bảo tồn tại c sao cho f'(c) = 0. Ta có f'(x) = 3x² - 1. Cho f'(c) = 0, ta có 3c² - 1 = 0, suy ra c² = 1/3, hay c = ±1/√3. Cả hai giá trị này đều nằm trong khoảng (-1, 1).")
  },
  {
    id: 33,
    question: React.createElement('p', null, 'Số thực không âm nào vượt qua bình phương của nó một lượng lớn nhất?'),
    options: [
      '1',
      '1/2',
      '2',
      'e',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('div', null, React.createElement('p', null, 'Ta cần tối đa hóa hàm số ', React.createElement('code', {className: 'font-mono'}, 'f(x) = x - x²'), ' với x ≥ 0.'), React.createElement('p', null, "Lấy đạo hàm: ", React.createElement('code', {className: 'font-mono'}, "f'(x) = 1 - 2x"), ". Cho f'(x) = 0, ta được x = 1/2."), React.createElement('p', null, "Vì f''(x) = -2 < 0, nên đây là một điểm cực đại. Vậy số đó là 1/2."))
  },
  {
    id: 34,
    question: React.createElement('p', null, 'Trên khoảng nào đồ thị của hàm số ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'f(x) = x⁴ - 4x³'), ' lõm (cong lên)?'),
    options: [
      '(0, 2)',
      '(-∞, 0) và (2, +∞)',
      '(-∞, 3)',
      '(3, +∞)',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, "Để xác định tính lõm, ta xét dấu của đạo hàm cấp hai f''(x). ", React.createElement('code', {className: 'font-mono'}, "f'(x) = 4x³ - 12x²"), ". ", React.createElement('code', {className: 'font-mono'}, "f''(x) = 12x² - 24x = 12x(x - 2)"), ". Đồ thị lõm khi f''(x) > 0, điều này xảy ra khi x < 0 hoặc x > 2. Do đó, các khoảng là (-∞, 0) và (2, +∞).")
  },
  {
    id: 35,
    question: React.createElement('p', null, 'Tìm đạo hàm của hàm số ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'f(x) = (eˣ) / (x² + 1)'), '.'),
    options: [
      'eˣ / (2x)',
      'eˣ(x - 1)² / (x² + 1)²',
      'eˣ(x² + 2x - 1) / (x² + 1)²',
      'eˣ / (x² + 1)',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, 'Sử dụng Quy tắc Thương (u/v)\' = (u\'v - uv\')/v². Với u = eˣ và v = x² + 1, ta có u\' = eˣ và v\' = 2x. Thay vào công thức: f\'(x) = [eˣ(x² + 1) - eˣ(2x)] / (x² + 1)² = eˣ(x² - 2x + 1) / (x² + 1)² = eˣ(x - 1)² / (x² + 1)². ')
  },
  {
    id: 36,
    question: React.createElement('p', null, 'Nếu một hàm số f(x) khả vi trên [1, 4] với ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'f(1) = 8'), ' và ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, "f'(x) ≤ 2"), ' với mọi x. Giá trị lớn nhất có thể của ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'f(4)'), ' là bao nhiêu?'),
    options: [
      '10',
      '6',
      '14',
      'Không thể xác định',
    ],
    correctAnswerIndex: 2,
    explanation: React.createElement('p', null, "Theo Định lý Giá trị Trung bình, có một số c trong (1, 4) sao cho f'(c) = [f(4) - f(1)] / (4 - 1). Do đó, [f(4) - 8] / 3 = f'(c) ≤ 2. Suy ra f(4) - 8 ≤ 6, hay f(4) ≤ 14. Giá trị lớn nhất có thể là 14.")
  },
  {
    id: 37,
    question: React.createElement('p', null, 'Giá trị lớn nhất tuyệt đối của hàm số ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'f(x) = x - 2sin(x)'), ' trên đoạn ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, '[0, 2π]'), ' là bao nhiêu?'),
    options: [
      'π/3 - √3',
      '5π/3 + √3',
      '2π',
      '0',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('div', null, React.createElement('p', null, "f'(x) = 1 - 2cos(x). Cho f'(x) = 0 ⇒ cos(x) = 1/2. Trên [0, 2π], x = π/3 và x = 5π/3."), React.createElement('p', null, "Ta so sánh giá trị tại các điểm tới hạn và hai đầu mút:"), React.createElement('ul', {className: 'list-disc list-inside ml-4'}, React.createElement('li', null, 'f(0) = 0'), React.createElement('li', null, 'f(π/3) = π/3 - √3 ≈ -0.685'), React.createElement('li', null, 'f(5π/3) = 5π/3 + √3 ≈ 6.968'), React.createElement('li', null, 'f(2π) = 2π ≈ 6.28')), React.createElement('p', null, 'Giá trị lớn nhất là 5π/3 + √3.'))
  },
  {
    id: 38,
    question: React.createElement('p', null, 'Tìm đạo hàm của hàm số ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'y = (ln x)ˣ'), '.'),
    options: [
      '(ln x)ˣ [ln(ln x) + 1/ln x]',
      'x(ln x)ˣ⁻¹',
      '(ln x)ˣ / x',
      '(ln x)ˣ [ln x + 1]',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('div', null, React.createElement('p', null, 'Sử dụng đạo hàm lôgarit. Lấy ln hai vế: ln(y) = x · ln(ln x).'), React.createElement('p', null, "Lấy đạo hàm ẩn hai vế: (1/y)·y' = 1·ln(ln x) + x·[1/ln x]·(1/x) = ln(ln x) + 1/ln x."), React.createElement('p', null, "Suy ra y' = y · [ln(ln x) + 1/ln x] = (ln x)ˣ [ln(ln x) + 1/ln x]."))
  },
  {
    id: 39,
    question: React.createElement('p', null, 'Một người cao 6 ft đi ra xa khỏi một cột đèn cao 15 ft với tốc độ 5 ft/s. Tốc độ di chuyển của đỉnh bóng của người đó trên mặt đất là bao nhiêu?'),
    options: [
      '25/3 ft/s',
      '10 ft/s',
      '5 ft/s',
      '50/3 ft/s',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('div', null, React.createElement('p', null, 'Gọi x là khoảng cách của người đó so với cột đèn, và s là chiều dài của bóng. Dùng tam giác đồng dạng: s/6 = (x+s)/15. Suy ra 9s = 6x, hay s = (2/3)x.'), React.createElement('p', null, 'Vị trí của đỉnh bóng là T = x + s = x + (2/3)x = (5/3)x.'), React.createElement('p', null, "Tốc độ của đỉnh bóng là dT/dt = (5/3)·(dx/dt). Với dx/dt = 5 ft/s, ta có dT/dt = (5/3)·5 = 25/3 ft/s."))
  },
  {
    id: 40,
    question: React.createElement('p', null, 'Tính giới hạn ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'lim(x→0⁺) (1 + sin(4x))ᶜᵒᵗ⁽ˣ⁾'), '.'),
    options: [
      '1',
      'e⁴',
      'e',
      '∞',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('div', null, React.createElement('p', null, "Đây là dạng vô định 1^∞. Đặt L là giới hạn. Ta tính ln(L) = lim cot(x)·ln(1 + sin(4x)) = lim ln(1 + sin(4x))/tan(x)."), React.createElement('p', null, "Đây là dạng 0/0. Áp dụng quy tắc L'Hôpital: lim [4cos(4x)/(1+sin(4x))] / sec²(x)."), React.createElement('p', null, "Thay x=0 vào, ta được [4(1)/1] / 1 = 4. Vì ln(L) = 4, nên L = e⁴."))
  },
  {
    id: 41,
    question: React.createElement('p', null, 'Giả sử ', React.createElement('code', {className: 'font-mono'}, "f'(c) = 0"), '. Theo Kiểm tra Đạo hàm cấp hai, nếu ', React.createElement('code', {className: 'font-mono'}, "f''(c) > 0"), ', thì f có gì tại c?'),
    options: [
      'Một điểm cực đại địa phương',
      'Một điểm cực tiểu địa phương',
      'Một điểm uốn',
      'Không thể kết luận',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, "Kiểm tra Đạo hàm cấp hai cho biết: Nếu f'(c) = 0 (tiếp tuyến nằm ngang) và f''(c) > 0 (đồ thị lõm/cong lên), thì hàm số có một điểm cực tiểu địa phương tại c. Giống như một cái bát ngửa lên, điểm thấp nhất có tiếp tuyến nằm ngang."),
  },
  {
    id: 42,
    question: React.createElement('p', null, 'Hai chiếc xe xuất phát từ cùng một điểm. Xe A đi về phía đông với tốc độ 60 km/h. Xe B đi về phía bắc với tốc độ 45 km/h. Tốc độ thay đổi của khoảng cách giữa hai xe sau 2 giờ là bao nhiêu?'),
    options: [
      '75 km/h',
      '105 km/h',
      '52.5 km/h',
      '150 km/h',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('div', null, React.createElement('p', null, "Gọi x là quãng đường của xe A, y là của xe B, và z là khoảng cách giữa chúng. Ta có z² = x² + y². Lấy đạo hàm theo t: 2z(dz/dt) = 2x(dx/dt) + 2y(dy/dt)."), React.createElement('p', null, "Sau 2 giờ, x = 120 km, y = 90 km. Khi đó, z = √(120² + 90²) = 150 km."), React.createElement('p', null, "Thay số: 2(150)(dz/dt) = 2(120)(60) + 2(90)(45)."), React.createElement('p', null, "300(dz/dt) = 14400 + 8100 = 22500. Suy ra dz/dt = 22500 / 300 = 75 km/h."))
  },
  {
    id: 43,
    question: React.createElement('p', null, 'Nếu đồ thị của đạo hàm ', React.createElement('code', { className: 'font-mono' }, "f'(x)"), ' cắt trục hoành từ trên xuống dưới tại ', React.createElement('code', { className: 'font-mono' }, 'x = a'), ', điều này có nghĩa là gì về hàm số gốc ', React.createElement('code', { className: 'font-mono' }, "f(x)"), ' tại ', React.createElement('code', { className: 'font-mono' }, 'x = a'), '?'),
    options: [
      'f(x) có một điểm cực tiểu địa phương.',
      'f(x) có một điểm cực đại địa phương.',
      'f(x) có một điểm uốn.',
      'f(x) không xác định.',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, "Khi f'(x) cắt trục hoành, f'(a) = 0. Khi nó cắt từ trên xuống dưới, dấu của f'(x) đổi từ dương sang âm. Theo Kiểm tra Đạo hàm cấp một, nếu đạo hàm đổi dấu từ dương (hàm tăng) sang âm (hàm giảm), thì hàm số gốc f(x) có một điểm cực đại địa phương tại điểm đó.")
  },
  {
    id: 44,
    question: React.createElement('p', null, 'Góc nghiêng θ nào của một mặt phẳng nghiêng sẽ tối đa hóa tầm xa của một vật được ném lên từ chân mặt phẳng với vận tốc ban đầu v₀ và góc ném α so với phương ngang? (Công thức tầm xa là R = 2v₀²sin(α-θ)cos(α) / (g cos²θ))'),
    options: [
      'θ = α/2 - π/4',
      'θ = α',
      'θ = α/2 + π/4',
      'θ = π/2 - α',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('div', null, React.createElement('p', null, "Để tối đa hóa R đối với θ, ta lấy đạo hàm dR/dθ và cho bằng 0. Đây là một bài toán phức tạp nhưng kết quả kinh điển cho thấy tầm xa được tối đa hóa khi mặt phẳng nghiêng chia đôi góc giữa phương ngang và góc ném ban đầu. Cụ thể, θ = α/2 - π/4. Đây là một ứng dụng của tối ưu hóa trong vật lý cổ điển."))
  },
  {
    id: 45,
    question: React.createElement('p', null, 'Một cửa sổ Norman có dạng hình chữ nhật với nửa hình tròn ở trên. Nếu chu vi của cửa sổ là 8m, bán kính ', React.createElement('code', { className: 'font-mono' }, 'r'), ' của nửa hình tròn phải bằng bao nhiêu để diện tích (lượng ánh sáng) là lớn nhất?'),
    options: [
      'r = 8 / (4 + π)',
      'r = 4 / π',
      'r = 8 / π',
      'r = 4 / (4 + π)',
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('div', null, React.createElement('p', null, "Gọi h là chiều cao phần chữ nhật, r là bán kính nửa hình tròn. Chiều rộng hình chữ nhật là 2r."), React.createElement('p', null, 'Chu vi: P = 2r + 2h + πr = 8. Suy ra h = 4 - r - (π/2)r.'), React.createElement('p', null, 'Diện tích: A = 2rh + (1/2)πr² = 2r(4 - r - (π/2)r) + (1/2)πr² = 8r - 2r² - πr² + (1/2)πr² = 8r - 2r² - (1/2)πr².'), React.createElement('p', null, "Lấy đạo hàm: A'(r) = 8 - 4r - πr = 8 - r(4 + π)."), React.createElement('p', null, "Cho A'(r) = 0, ta được r = 8 / (4 + π)."))
  },
  {
    id: 46,
    question: React.createElement('p', null, "Giả sử đồ thị của đạo hàm cấp hai f''(x) là một đường thẳng có hệ số góc âm và đi qua điểm (1, -2). Nếu f'(1) = 0, phát biểu nào sau đây là đúng về hàm số f(x) tại x=1?"),
    options: [
      'f(x) có một điểm cực tiểu địa phương tại x=1.',
      'f(x) có một điểm cực đại địa phương tại x=1.',
      'f(x) có một điểm uốn tại x=1.',
      'Không thể kết luận gì về f(x) tại x=1.',
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, "Ta được cho f'(1) = 0 và f''(1) = -2. Vì f'(1) = 0, x=1 là một điểm tới hạn. Vì f''(1) = -2 < 0, theo Kiểm tra Đạo hàm cấp hai, f(x) có một điểm cực đại địa phương tại x=1.")
  },
  {
    id: 47,
    question: React.createElement('p', null, 'Một ngọn đèn rọi đặt trên mặt đất cách bệ phóng 2000 ft theo dõi một tên lửa đang bay lên thẳng đứng. Khi tên lửa ở độ cao 2000 ft, vận tốc của nó là 600 ft/s. Tại thời điểm đó, góc nâng (θ) của đèn rọi đang thay đổi với tốc độ bao nhiêu (rad/s)?'),
    options: [
      '0.075 rad/s',
      '0.3 rad/s',
      '0.6 rad/s',
      '0.15 rad/s',
    ],
    correctAnswerIndex: 3,
    explanation: React.createElement('div', null, React.createElement('p', null, "Gọi h là chiều cao tên lửa. Ta có tan(θ) = h / 2000. Lấy đạo hàm theo thời gian t: sec²(θ)·(dθ/dt) = (1/2000)·(dh/dt)."), React.createElement('p', null, "Khi h = 2000, tam giác là tam giác vuông cân, nên θ = π/4. Khi đó, sec²(π/4) = (√2)² = 2."), React.createElement('p', null, "Thay số: 2·(dθ/dt) = (1/2000)·600 = 0.3. Suy ra dθ/dt = 0.15 rad/s."))
  },
  {
    id: 48,
    question: React.createElement('p', null, 'Hàm số nào sau đây liên tục tại x=0 nhưng không khả vi (không có đạo hàm) tại x=0?'),
    options: [
      'f(x) = 1/x',
      'f(x) = sin(x)',
      'f(x) = x|x|',
      'f(x) = ³√x',
    ],
    correctAnswerIndex: 3,
    explanation: React.createElement('div', null, React.createElement('p', null, 'Hàm f(x) = ³√x liên tục ở mọi nơi, bao gồm cả x=0. Tuy nhiên, đạo hàm của nó là f\'(x) = 1 / (3(³√x)²), không xác định tại x=0.'), React.createElement('p', null, 'Điều này tương ứng với một tiếp tuyến thẳng đứng tại x=0 trên đồ thị của hàm số, do đó hàm số không khả vi tại điểm đó. Các hàm khác hoặc không liên tục (1/x), hoặc khả vi (sin(x), x|x|).'))
  },
  {
    id: 49,
    question: React.createElement('p', null, 'Một hàm số f(x) có ', React.createElement('code', { className: 'font-mono' }, "f'(3) = 0"), ' và ', React.createElement('code', { className: 'font-mono' }, "f''(3) = -5"), '. Phát biểu nào sau đây là đúng về f(x) tại x=3?'),
    options: [
      "f(x) có một điểm cực tiểu địa phương.",
      "f(x) có một điểm cực đại địa phương.",
      "f(x) có một điểm uốn.",
      "Không đủ thông tin để kết luận.",
    ],
    correctAnswerIndex: 1,
    explanation: React.createElement('p', null, "Theo Kiểm tra Đạo hàm cấp hai, vì f'(3) = 0 (điểm tới hạn) và f''(3) = -5 < 0 (đồ thị lồi/cong xuống), hàm số f(x) đạt một điểm cực đại địa phương tại x=3."),
  },
  {
    id: 50,
    question: React.createElement('p', null, 'Tính giới hạn sau: ', React.createElement('code', { className: 'font-mono bg-slate-200 px-1 rounded' }, 'lim(x→∞) (1 + 2/x)ˣ'), '.'),
    options: [
      "e²",
      "e",
      "1",
      "∞",
    ],
    correctAnswerIndex: 0,
    explanation: React.createElement('p', null, "Đây là một dạng giới hạn kinh điển liên quan đến số e. Giới hạn có dạng vô định 1^∞. Một trong những định nghĩa của số e là ", React.createElement('code', {className: 'font-mono'}, 'lim(n→∞) (1 + 1/n)ⁿ = e'), ". Tổng quát hơn, ", React.createElement('code', {className: 'font-mono'}, 'lim(x→∞) (1 + a/x)ˣ = eª'), ". Trong trường hợp này, a=2, vậy giới hạn là e²."),
  },
];