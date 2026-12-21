import type { ExamData } from '../types/exam';

export const EXAM_01: ExamData = {
  id: 'de-01',
  code: 'ĐỀ SỐ 01',
  title: 'Đề ôn tập Cuối Học kì I – Đề số 01',
  subtitle: 'Môn Toán – Lớp 10 • Đề chuẩn cấu trúc 4 phần',
  schoolYear: 'Năm học 2026 – 2027',
  durationMinutes: 90,
  totalPoints: 10,
  topics: ['Mệnh đề & Tập hợp', 'Hệ thức lượng', 'Vectơ & Tọa độ Oxy', 'Thống kê'],
  part1: [
    {
      id: 'd1-p1-q1',
      number: 1,
      part: 1,
      points: 0.25,
      topic: 'Mệnh đề',
      prompt: 'Trong các phát biểu sau, phát biểu nào là mệnh đề chứa biến?',
      options: [
        { label: 'A', content: '$x^{2} - 3x + 2 = 0$ với $x \\in \\mathbb{R}$.' },
        { label: 'B', content: '$15$ là số nguyên tố.' },
        { label: 'C', content: 'Hôm nay trời đẹp quá!' },
        { label: 'D', content: 'Tổng ba góc trong một tam giác bằng $180^\\circ$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Phát biểu "$x^2 - 3x + 2 = 0$ với $x \\in \\mathbb{R}$" chưa xác định được tính đúng sai nếu chưa cho giá trị cụ thể của $x$, nên đây là mệnh đề chứa biến. Câu B là mệnh đề sai, câu C là câu cảm thán, câu D là mệnh đề đúng.',
    },
    {
      id: 'd1-p1-q2',
      number: 2,
      part: 1,
      points: 0.25,
      topic: 'Tập hợp',
      prompt: 'Cho hai tập hợp $A = (-3; 5]$ và $B = [1; 8)$. Tập hợp $A \\cup B$ bằng',
      options: [
        { label: 'A', content: '$[1; 5]$.' },
        { label: 'B', content: '$(-3; 8)$.' },
        { label: 'C', content: '$(-3; 1)$.' },
        { label: 'D', content: '$(5; 8)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Hợp của hai tập hợp $A = (-3; 5]$ và $B = [1; 8)$ gồm tất cả các số thực thuộc $A$ hoặc thuộc $B$, tức là $A \\cup B = (-3; 8)$.',
    },
    {
      id: 'd1-p1-q3',
      number: 3,
      part: 1,
      points: 0.25,
      topic: 'Hệ thức lượng trong tam giác',
      prompt:
        'Cho tam giác $ABC$ có $BC = a$, $AC = b$, $AB = c$ và $p = \\frac{a + b + c}{2}$. Công thức nào sau đây tính đúng diện tích $S$ của tam giác $ABC$?',
      options: [
        { label: 'A', content: '$S = \\sqrt{p(p - a)(p - b)(p - c)}$.' },
        { label: 'B', content: '$S = \\sqrt{(p - a)(p - b)(p - c)}$.' },
        { label: 'C', content: '$S = \\frac{1}{2}\\sqrt{p(p - a)(p - b)(p - c)}$.' },
        { label: 'D', content: '$S = p(p - a)(p - b)(p - c)$.' },
      ],
      correctAnswer: 'A',
      explanation: 'Theo công thức Hê-rông (Heron), diện tích tam giác là $S = \\sqrt{p(p - a)(p - b)(p - c)}$.',
    },
    {
      id: 'd1-p1-q4',
      number: 4,
      part: 1,
      points: 0.25,
      topic: 'Hệ thức lượng trong tam giác',
      prompt: 'Cho tam giác $ABC$ có $AB = 6$, $BC = 10$ và $AC = 14$. Số đo của góc $B$ bằng',
      figureId: 'd1-p1-q4',
      options: [
        { label: 'A', content: '$60^\\circ$.' },
        { label: 'B', content: '$120^\\circ$.' },
        { label: 'C', content: '$45^\\circ$.' },
        { label: 'D', content: '$135^\\circ$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Áp dụng định lí côsin: $\\cos B = \\frac{AB^2 + BC^2 - AC^2}{2 \\cdot AB \\cdot BC} = \\frac{6^2 + 10^2 - 14^2}{2 \\cdot 6 \\cdot 10} = \\frac{-60}{120} = -\\frac{1}{2} \\Rightarrow \\widehat{B} = 120^\\circ$.',
    },
    {
      id: 'd1-p1-q5',
      number: 5,
      part: 1,
      points: 0.25,
      topic: 'Vectơ',
      prompt:
        'Cho ba điểm phân biệt $A, B, C$. Số các vectơ khác vectơ-không có điểm đầu và điểm cuối lấy từ ba điểm đã cho là',
      options: [
        { label: 'A', content: '$3$.' },
        { label: 'B', content: '$4$.' },
        { label: 'C', content: '$6$.' },
        { label: 'D', content: '$9$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Có $3$ cách chọn điểm đầu và $2$ cách chọn điểm cuối (khác điểm đầu), nên có $3 \\times 2 = 6$ vectơ: $\\overrightarrow{AB}, \\overrightarrow{BA}, \\overrightarrow{AC}, \\overrightarrow{CA}, \\overrightarrow{BC}, \\overrightarrow{CB}$.',
    },
    {
      id: 'd1-p1-q6',
      number: 6,
      part: 1,
      points: 0.25,
      topic: 'Vectơ',
      prompt: 'Cho hình bình hành $ABCD$ có tâm $O$. Khẳng định nào sau đây sai?',
      figureId: 'd1-p1-q6',
      options: [
        { label: 'A', content: '$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.' },
        { label: 'B', content: '$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = \\vec{0}$.' },
        { label: 'C', content: '$\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{BD}$.' },
        { label: 'D', content: '$\\overrightarrow{BA} + \\overrightarrow{BC} = 2\\overrightarrow{BO}$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Theo quy tắc hiệu: $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB} \\neq \\overrightarrow{BD}$. Do đó khẳng định C sai.',
    },
    {
      id: 'd1-p1-q7',
      number: 7,
      part: 1,
      points: 0.25,
      topic: 'Tọa độ vectơ',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho vectơ $\\vec{a} = 5\\vec{i} - \\vec{j}$. Tọa độ của vectơ $\\vec{a}$ là',
      options: [
        { label: 'A', content: '$(5; -1)$.' },
        { label: 'B', content: '$(-1; 5)$.' },
        { label: 'C', content: '$(5; 1)$.' },
        { label: 'D', content: '$(-5; 1)$.' },
      ],
      correctAnswer: 'A',
      explanation: 'Vì $\\vec{a} = x\\vec{i} + y\\vec{j} = 5\\vec{i} + (-1)\\vec{j}$ nên $\\vec{a} = (5; -1)$.',
    },
    {
      id: 'd1-p1-q8',
      number: 8,
      part: 1,
      points: 0.25,
      topic: 'Tọa độ điểm',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $E(-3; 2)$ và $F(1; -4)$. Tọa độ trung điểm $K$ của đoạn thẳng $EF$ là',
      figureId: 'd1-p1-q8',
      options: [
        { label: 'A', content: '$K(-1; -1)$.' },
        { label: 'B', content: '$K(4; -6)$.' },
        { label: 'C', content: '$K(-2; -2)$.' },
        { label: 'D', content: '$K(2; -3)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Tọa độ trung điểm $K$ là $x_K = \\frac{-3 + 1}{2} = -1$, $y_K = \\frac{2 + (-4)}{2} = -1$. Vậy $K(-1; -1)$.',
    },
    {
      id: 'd1-p1-q9',
      number: 9,
      part: 1,
      points: 0.25,
      topic: 'Tọa độ vectơ',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{u} = (-2; 3)$ và $\\vec{v} = (4; -1)$. Tọa độ của vectơ $\\vec{u} - \\vec{v}$ là',
      options: [
        { label: 'A', content: '$(2; 2)$.' },
        { label: 'B', content: '$(-6; 4)$.' },
        { label: 'C', content: '$(6; -4)$.' },
        { label: 'D', content: '$(-6; 2)$.' },
      ],
      correctAnswer: 'B',
      explanation: '$\\vec{u} - \\vec{v} = (-2 - 4; 3 - (-1)) = (-6; 4)$.',
    },
    {
      id: 'd1-p1-q10',
      number: 10,
      part: 1,
      points: 0.25,
      topic: 'Tích vô hướng',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{a} = (2; -4)$ và $\\vec{b} = (m; 3)$. Giá trị của tham số $m$ để $\\vec{a} \\perp \\vec{b}$ là',
      options: [
        { label: 'A', content: '$m = -6$.' },
        { label: 'B', content: '$m = 6$.' },
        { label: 'C', content: '$m = \\frac{3}{2}$.' },
        { label: 'D', content: '$m = -\\frac{3}{2}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        '$\\vec{a} \\perp \\vec{b} \\Leftrightarrow \\vec{a} \\cdot \\vec{b} = 0 \\Leftrightarrow 2m + (-4)\\cdot 3 = 0 \\Leftrightarrow 2m = 12 \\Leftrightarrow m = 6$.',
    },
    {
      id: 'd1-p1-q11',
      number: 11,
      part: 1,
      points: 0.25,
      topic: 'Số gần đúng',
      prompt:
        'Cho số gần đúng $a = 154925$ với độ chính xác $d = 400$. Số quy tròn của số gần đúng $a$ là',
      options: [
        { label: 'A', content: '$154900$.' },
        { label: 'B', content: '$155000$.' },
        { label: 'C', content: '$150000$.' },
        { label: 'D', content: '$154000$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Độ chính xác $d = 400$ đến hàng trăm nên ta quy tròn số $a = 154925$ đến hàng nghìn, được $155000$.',
    },
    {
      id: 'd1-p1-q12',
      number: 12,
      part: 1,
      points: 0.25,
      topic: 'Thống kê',
      prompt:
        'Mẫu số liệu sau đây cho biết chiều cao (đơn vị: cm) của $7$ học sinh trong tổ $2$: $159; 162; 165; 168; 170; 171; 172$. Khoảng biến thiên của mẫu số liệu trên là',
      options: [
        { label: 'A', content: '$13$.' },
        { label: 'B', content: '$12$.' },
        { label: 'C', content: '$7$.' },
        { label: 'D', content: '$168$.' },
      ],
      correctAnswer: 'A',
      explanation: 'Khoảng biến thiên $R = x_{\\max} - x_{\\min} = 172 - 159 = 13$.',
    },
  ],
  part2: [
    {
      id: 'd1-p2-q1',
      number: 1,
      part: 2,
      points: 1,
      topic: 'Tọa độ trong mặt phẳng Oxy',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A(1; 1)$, $B(3; 5)$, $C(-1; 3)$.',
      figureId: 'd1-p2-q1',
      items: [
        {
          key: 'a',
          statement: 'Tọa độ của vectơ $\\overrightarrow{AB}$ là $(2; 4)$ và độ dài cạnh $AB$ bằng $2\\sqrt{5}$.',
          isTrue: true,
          explanation:
            '$\\overrightarrow{AB} = (3 - 1; 5 - 1) = (2; 4) \\Rightarrow AB = \\sqrt{2^2 + 4^2} = \\sqrt{20} = 2\\sqrt{5}$.',
        },
        {
          key: 'b',
          statement: 'Ba điểm $A, B, C$ không thẳng hàng và trọng tâm của tam giác $ABC$ là $G(1; 3)$.',
          isTrue: true,
          explanation:
            '$\\overrightarrow{AC} = (-2; 2)$ không cùng phương với $\\overrightarrow{AB} = (2; 4)$ nên $A, B, C$ không thẳng hàng. Trọng tâm $G\\left(\\frac{1+3-1}{3}; \\frac{1+5+3}{3}\\right) = G(1; 3)$.',
        },
        {
          key: 'c',
          statement: 'Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 4$.',
          isTrue: true,
          explanation: '$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 2 \\cdot (-2) + 4 \\cdot 2 = -4 + 8 = 4$.',
        },
        {
          key: 'd',
          statement: 'Điểm $M(a; b)$ để $ABMC$ là hình bình hành có tổng $a + b = 8$.',
          isTrue: true,
          explanation:
            '$ABMC$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{CM} \\Leftrightarrow (2; 4) = (a + 1; b - 3) \\Leftrightarrow a = 1, b = 7$. Vậy $M(1; 7)$ và $a + b = 8$.',
        },
      ],
    },
    {
      id: 'd1-p2-q2',
      number: 2,
      part: 2,
      points: 1,
      topic: 'Các số đặc trưng đo xu thế trung tâm và độ phân tán',
      prompt:
        'Thời gian chờ xe buýt (đơn vị: phút) của $10$ học sinh tại cùng một bến xe được thống kê như sau: $1; 4; 5; 6; 6; 8; 10; 11; 12; 25$.',
      items: [
        {
          key: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu trên là $24$.',
          isTrue: true,
          explanation: 'Mẫu đã sắp xếp không giảm. Khoảng biến thiên $R = 25 - 1 = 24$.',
        },
        {
          key: 'b',
          statement: 'Tứ phân vị thứ nhất của mẫu số liệu là $Q_{1} = 5$, tứ phân vị thứ ba là $Q_{3} = 11$.',
          isTrue: true,
          explanation:
            'Nửa dưới ($5$ số đầu): $1; 4; 5; 6; 6 \\Rightarrow Q_1 = 5$. Nửa trên ($5$ số cuối): $8; 10; 11; 12; 25 \\Rightarrow Q_3 = 11$.',
        },
        {
          key: 'c',
          statement: 'Số trung bình của mẫu số liệu trên bằng $8,8$ phút và số trung vị bằng $7$ phút.',
          isTrue: true,
          explanation:
            'Số trung bình $\\overline{x} = \\frac{88}{10} = 8,8$ (phút); số trung vị $M_e = \\frac{6 + 8}{2} = 7$ (phút).',
        },
        {
          key: 'd',
          statement: 'Mẫu số liệu trên không có giá trị bất thường nào.',
          isTrue: false,
          explanation:
            '$\\Delta_Q = 11 - 5 = 6$. Ngưỡng trên: $Q_3 + 1,5\\Delta_Q = 11 + 9 = 20 < 25$. Do đó $25$ là giá trị bất thường.',
        },
      ],
    },
  ],
  part3: [
    {
      id: 'd1-p3-q1',
      number: 1,
      part: 3,
      points: 0.5,
      topic: 'Ứng dụng định lí côsin',
      prompt:
        'Hai tàu đánh cá cùng xuất phát từ bến $A$ và đi thẳng đều về hai vùng biển khác nhau theo hai hướng tạo với nhau một góc $120^\\circ$. Tàu thứ nhất đi với tốc độ $8$ hải lí/giờ và tàu thứ hai đi với tốc độ $10$ hải lí/giờ. Hỏi sau bao nhiêu giờ thì khoảng cách giữa hai tàu là $60$ hải lí (làm tròn kết quả đến hàng phần mười)?',
      figureId: 'd1-p3-q1',
      acceptedAnswers: ['3,8', '3.8'],
      displayAnswer: '3,8',
      unit: 'giờ',
      explanation:
        'Sau $t$ giờ ($t > 0$), quãng đường hai tàu đi được lần lượt là $8t$ và $10t$.\nTheo định lí côsin:\n$$(8t)^2 + (10t)^2 - 2 \\cdot 8t \\cdot 10t \\cdot \\cos 120^\\circ = 60^2$$\n$$\\Leftrightarrow 64t^2 + 100t^2 + 80t^2 = 3600 \\Leftrightarrow 244t^2 = 3600 \\Rightarrow t = \\sqrt{\\frac{3600}{244}} \\approx 3,84 \\approx 3,8 \\text{ (giờ)}.$$',
    },
    {
      id: 'd1-p3-q2',
      number: 2,
      part: 3,
      points: 0.5,
      topic: 'Phân tích vectơ',
      prompt:
        'Cho $\\Delta ABC$. Gọi $M, N$ lần lượt là trung điểm của $AB, AC$. Khi đó: $\\overrightarrow{CB} = a \\cdot \\overrightarrow{CM} + b \\cdot \\overrightarrow{BN}$. Tính $a - b$ (làm tròn kết quả đến hàng phần trăm).',
      figureId: 'd1-p3-q2',
      acceptedAnswers: ['1,33', '1.33', '4/3'],
      displayAnswer: '1,33',
      explanation:
        'Ta có $\\overrightarrow{CB} = \\overrightarrow{CM} + \\overrightarrow{MN} + \\overrightarrow{NB} = \\overrightarrow{CM} + \\frac{1}{2}\\overrightarrow{BC} - \\overrightarrow{BN}$.\nSuy ra $\\overrightarrow{CB} + \\frac{1}{2}\\overrightarrow{CB} = \\overrightarrow{CM} - \\overrightarrow{BN} \\Leftrightarrow \\frac{3}{2}\\overrightarrow{CB} = \\overrightarrow{CM} - \\overrightarrow{BN} \\Rightarrow \\overrightarrow{CB} = \\frac{2}{3}\\overrightarrow{CM} - \\frac{2}{3}\\overrightarrow{BN}$.\nVậy $a = \\frac{2}{3}, b = -\\frac{2}{3} \\Rightarrow a - b = \\frac{2}{3} - \\left(-\\frac{2}{3}\\right) = \\frac{4}{3} \\approx 1,33$.',
    },
    {
      id: 'd1-p3-q3',
      number: 3,
      part: 3,
      points: 0.5,
      topic: 'Tích vô hướng – Công cơ học',
      prompt:
        'Một người dùng một lực $\\vec{F}$ có độ lớn $120\\text{ N}$ kéo một thùng hàng di chuyển trên mặt sàn nằm ngang một quãng đường dài $25\\text{ m}$. Biết phương của lực $\\vec{F}$ hợp với hướng dịch chuyển của thùng hàng một góc $30^\\circ$. Tính công sinh bởi lực $\\vec{F}$ (đơn vị: Jun, làm tròn kết quả đến hàng đơn vị).',
      figureId: 'd1-p3-q3',
      acceptedAnswers: ['2598'],
      displayAnswer: '2598',
      unit: 'J',
      explanation:
        'Công sinh bởi lực $\\vec{F}$ là:\n$$A = F \\cdot s \\cdot \\cos 30^\\circ = 120 \\cdot 25 \\cdot \\frac{\\sqrt{3}}{2} = 1500\\sqrt{3} \\approx 2598\\text{ (J)}.$$',
    },
    {
      id: 'd1-p3-q4',
      number: 4,
      part: 3,
      points: 0.5,
      topic: 'Số trung bình cộng',
      prompt:
        'Kết quả khảo sát điểm kiểm tra môn Toán của $40$ học sinh lớp 10B được thống kê trong bảng tần số sau:',
      table: {
        headers: ['Điểm', '5', '6', '7', '8', '9', '10'],
        rows: [['Số học sinh', '3', '7', '12', '10', '6', '2']],
      },
      acceptedAnswers: ['7,375', '7.375', '295/40', '59/8'],
      displayAnswer: '7,375',
      explanation:
        'Tính điểm trung bình của $40$ học sinh lớp 10B:\n$$\\overline{x} = \\frac{5 \\cdot 3 + 6 \\cdot 7 + 7 \\cdot 12 + 8 \\cdot 10 + 9 \\cdot 6 + 10 \\cdot 2}{40} = \\frac{295}{40} = 7,375.$$',
    },
  ],
  part4: [
    {
      id: 'd1-p4-q1',
      number: 1,
      part: 4,
      points: 0.75,
      topic: 'Tổng hiệu vectơ',
      prompt:
        'Cho ngũ giác $ABCDE$. Tính: $\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{AD} - \\overrightarrow{AC} + \\overrightarrow{BE} - \\overrightarrow{BD}$.',
      figureId: 'd1-p4-q1',
      solutionSteps: [
        'Nhóm các cặp vectơ để áp dụng quy tắc cộng và quy tắc hiệu: $(\\overrightarrow{AB} + \\overrightarrow{BC}) + (\\overrightarrow{AD} - \\overrightarrow{AC}) + (\\overrightarrow{BE} - \\overrightarrow{BD})$.',
        'Ta có $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$, $\\overrightarrow{BE} - \\overrightarrow{BD} = \\overrightarrow{DE}$, nên biểu thức bằng $\\overrightarrow{AC} + \\overrightarrow{AD} - \\overrightarrow{AC} + \\overrightarrow{DE}$.',
        'Rút gọn $\\overrightarrow{AC} - \\overrightarrow{AC} = \\vec{0}$, còn lại $\\overrightarrow{AD} + \\overrightarrow{DE} = \\overrightarrow{AE}$.',
      ],
      finalAnswer: '$\\overrightarrow{AE}$',
      rubric: [
        {
          id: 'd1-p4-q1-r1',
          description: 'Áp dụng quy tắc ba điểm: $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ và $\\overrightarrow{BE} - \\overrightarrow{BD} = \\overrightarrow{DE}$.',
          points: 0.25,
        },
        {
          id: 'd1-p4-q1-r2',
          description: 'Thu gọn $\\overrightarrow{AC} + \\overrightarrow{AD} - \\overrightarrow{AC} + \\overrightarrow{DE} = \\overrightarrow{AD} + \\overrightarrow{DE}$.',
          points: 0.25,
        },
        {
          id: 'd1-p4-q1-r3',
          description: 'Kết luận kết quả bằng $\\overrightarrow{AE}$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd1-p4-q2',
      number: 2,
      part: 4,
      points: 0.75,
      topic: 'Tổng hợp lực',
      prompt:
        'Cho hai lực $\\vec{F}_{1}$ và $\\vec{F}_{2}$ có chung điểm đặt $O$ và tạo với nhau một góc $60^\\circ$. Biết cường độ của lực $\\vec{F}_{1}$ bằng $60\\text{ N}$ và cường độ của lực $\\vec{F}_{2}$ bằng $100\\text{ N}$. Tính cường độ hợp lực của hai lực trên (làm tròn kết quả đến hàng đơn vị theo đơn vị Niutơn).',
      figureId: 'd1-p4-q2',
      solutionSteps: [
        'Hợp lực của hai lực $\\vec{F}_{1}$ và $\\vec{F}_{2}$ là $\\vec{F} = \\vec{F}_{1} + \\vec{F}_{2}$.',
        'Bình phương vô hướng: $|\\vec{F}|^{2} = |\\vec{F}_{1}|^{2} + |\\vec{F}_{2}|^{2} + 2|\\vec{F}_{1}|\\cdot|\\vec{F}_{2}|\\cos 60^\\circ = 60^{2} + 100^{2} + 2 \\cdot 60 \\cdot 100 \\cdot \\frac{1}{2} = 19600$.',
        'Suy ra cường độ hợp lực: $|\\vec{F}| = \\sqrt{19600} = 140\\text{ (N)}$.',
      ],
      finalAnswer: '$140\\text{ N}$',
      rubric: [
        {
          id: 'd1-p4-q2-r1',
          description: 'Viết biểu thức hợp lực $\\vec{F} = \\vec{F}_1 + \\vec{F}_2$ và công thức bình phương độ dài.',
          points: 0.25,
        },
        {
          id: 'd1-p4-q2-r2',
          description: 'Thay số đúng tính được $|\\vec{F}|^2 = 19600$.',
          points: 0.25,
        },
        {
          id: 'd1-p4-q2-r3',
          description: 'Kết luận đúng cường độ hợp lực $|\\vec{F}| = 140\\text{ N}$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd1-p4-q3',
      number: 3,
      part: 4,
      points: 0.75,
      topic: 'Tọa độ & Tích vô hướng',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(1; 4)$ và $B(4; 1)$. Tìm tọa độ điểm $E$ trên trục $Ox$ để tam giác $ABE$ vuông tại $A$.',
      figureId: 'd1-p4-q3',
      solutionSteps: [
        'Vì $E \\in Ox$ nên $E(x; 0)$.',
        'Tính tọa độ các vectơ: $\\overrightarrow{AB} = (3; -3)$ và $\\overrightarrow{AE} = (x - 1; -4)$.',
        'Tam giác $ABE$ vuông tại $A \\Leftrightarrow \\overrightarrow{AB} \\perp \\overrightarrow{AE} \\Leftrightarrow \\overrightarrow{AB} \\cdot \\overrightarrow{AE} = 0 \\Leftrightarrow 3(x - 1) + (-3)(-4) = 0 \\Leftrightarrow 3(x - 1) + 12 = 0 \\Leftrightarrow x = -3$.',
        'Vậy $E(-3; 0)$.',
      ],
      finalAnswer: '$E(-3; 0)$',
      rubric: [
        {
          id: 'd1-p4-q3-r1',
          description: 'Gọi $E(x; 0) \\in Ox$ và tính đúng $\\overrightarrow{AB} = (3; -3)$, $\\overrightarrow{AE} = (x - 1; -4)$.',
          points: 0.25,
        },
        {
          id: 'd1-p4-q3-r2',
          description: 'Lập điều kiện vuông tại $A$: $\\overrightarrow{AB} \\cdot \\overrightarrow{AE} = 0 \\Leftrightarrow 3(x - 1) + 12 = 0$.',
          points: 0.25,
        },
        {
          id: 'd1-p4-q3-r3',
          description: 'Giải được $x = -3$ và kết luận $E(-3; 0)$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd1-p4-q4',
      number: 4,
      part: 4,
      points: 0.75,
      topic: 'Tích vô hướng trong hình học phẳng',
      prompt:
        'Cho hình thang vuông $ABCD$ vuông tại $A$ và $D$ có đáy lớn $CD = 6$, đáy nhỏ $AB = 3$ và đường cao $AD = 4$. Gọi $M$ là trung điểm của cạnh $AD$. Tính tích vô hướng $\\overrightarrow{MB} \\cdot \\overrightarrow{MC}$.',
      figureId: 'd1-p4-q4',
      solutionSteps: [
        'Phân tích vectơ: $\\overrightarrow{MB} = \\overrightarrow{MA} + \\overrightarrow{AB}$ và $\\overrightarrow{MC} = \\overrightarrow{MD} + \\overrightarrow{DC}$.',
        'Vì $M$ là trung điểm $AD = 4$ nên $MA = MD = 2$ và $\\overrightarrow{MA} = -\\overrightarrow{MD} \\Rightarrow \\overrightarrow{MA} \\cdot \\overrightarrow{MD} = -4$. Do $AD \\perp AB$ và $AD \\perp DC$ nên $\\overrightarrow{MA} \\cdot \\overrightarrow{DC} = 0$, $\\overrightarrow{MD} \\cdot \\overrightarrow{AB} = 0$.',
        'Hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{DC}$ cùng hướng nên $\\overrightarrow{AB} \\cdot \\overrightarrow{DC} = AB \\cdot DC = 3 \\cdot 6 = 18$.',
        'Suy ra: $\\overrightarrow{MB} \\cdot \\overrightarrow{MC} = \\overrightarrow{MA} \\cdot \\overrightarrow{MD} + \\overrightarrow{AB} \\cdot \\overrightarrow{DC} = -4 + 18 = 14$.',
      ],
      finalAnswer: '$14$',
      rubric: [
        {
          id: 'd1-p4-q4-r1',
          description: 'Phân tích đúng $\\overrightarrow{MB} = \\overrightarrow{MA} + \\overrightarrow{AB}$ và $\\overrightarrow{MC} = \\overrightarrow{MD} + \\overrightarrow{DC}$.',
          points: 0.25,
        },
        {
          id: 'd1-p4-q4-r2',
          description: 'Tính đúng $\\overrightarrow{MA} \\cdot \\overrightarrow{MD} = -4$, các tích vuông góc bằng $0$, và $\\overrightarrow{AB} \\cdot \\overrightarrow{DC} = 18$.',
          points: 0.25,
        },
        {
          id: 'd1-p4-q4-r3',
          description: 'Kết luận $\\overrightarrow{MB} \\cdot \\overrightarrow{MC} = 14$.',
          points: 0.25,
        },
      ],
    },
  ],
};
