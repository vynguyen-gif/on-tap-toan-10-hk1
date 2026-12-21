import type { ExamData } from '../types/exam';

export const EXAM_04: ExamData = {
  id: 'de-04',
  code: 'ĐỀ SỐ 04',
  title: 'Đề ôn tập Cuối Học kì I – Đề số 04',
  subtitle: 'Môn Toán – Lớp 10 • Đề chuẩn cấu trúc 4 phần',
  schoolYear: 'Năm học 2026 – 2027',
  durationMinutes: 90,
  totalPoints: 10,
  topics: ['Mệnh đề & Tập hợp', 'Hệ thức lượng', 'Vectơ & Tọa độ Oxy', 'Thống kê'],
  part1: [
    {
      id: 'd4-p1-q1',
      number: 1,
      part: 1,
      points: 0.25,
      topic: 'Mệnh đề với lượng từ',
      prompt: 'Trong các mệnh đề sau, mệnh đề nào là mệnh đề sai?',
      options: [
        { label: 'A', content: '$\\exists x \\in \\mathbb{Z}: x^{2} - 4 = 0$.' },
        { label: 'B', content: '$\\forall x \\in \\mathbb{R}: x^{2} + 1 > 0$.' },
        { label: 'C', content: '$\\forall n \\in \\mathbb{N}: n^{2} \\ge n$.' },
        { label: 'D', content: '$\\exists x \\in \\mathbb{Q}: x^{2} = 2$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Phương trình $x^2 = 2$ chỉ có nghiệm $x = \\pm\\sqrt{2} \\notin \\mathbb{Q}$, nên mệnh đề "$\\exists x \\in \\mathbb{Q}: x^2 = 2$" là sai.',
    },
    {
      id: 'd4-p1-q2',
      number: 2,
      part: 1,
      points: 0.25,
      topic: 'Tập hợp',
      prompt: 'Tập hợp nào sau đây là tập rỗng?',
      options: [
        { label: 'A', content: '$A = \\{x \\in \\mathbb{Z} \\mid |x| < 1\\}$.' },
        { label: 'B', content: '$B = \\{x \\in \\mathbb{R} \\mid x^{2} - 4x + 5 = 0\\}$.' },
        { label: 'C', content: '$C = \\{x \\in \\mathbb{N} \\mid x^{2} - x = 0\\}$.' },
        { label: 'D', content: '$D = \\{x \\in \\mathbb{Q} \\mid (x - 1)(x^{2} - 9) = 0\\}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Phương trình $x^2 - 4x + 5 = (x - 2)^2 + 1 = 0$ vô nghiệm trên $\\mathbb{R}$, nên $B = \\emptyset$. Trong khi $A = \\{0\\}$, $C = \\{0; 1\\}$, $D = \\{-3; 1; 3\\}$.',
    },
    {
      id: 'd4-p1-q3',
      number: 3,
      part: 1,
      points: 0.25,
      topic: 'Hệ thức lượng trong tam giác',
      prompt: 'Cho tam giác $ABC$ có $BC = a$, $AC = b$, $AB = c$. Mệnh đề nào sau đây sai?',
      options: [
        { label: 'A', content: '$a^{2} = b^{2} + c^{2} - 2bc\\cos A$.' },
        { label: 'B', content: '$S = \\frac{1}{2}bc\\sin A$.' },
        { label: 'C', content: '$b^{2} = a^{2} + c^{2} + 2ac\\cos B$.' },
        { label: 'D', content: '$\\frac{a}{\\sin A} = \\frac{c}{\\sin C}$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Theo định lí côsin, $b^2 = a^2 + c^2 - 2ac\\cos B$ (dấu trừ, không phải dấu cộng). Vậy C sai.',
    },
    {
      id: 'd4-p1-q4',
      number: 4,
      part: 1,
      points: 0.25,
      topic: 'Công thức Heron',
      prompt:
        'Cho tam giác $ABC$ có độ dài ba cạnh $a = 5$, $b = 6$, $c = 7$. Diện tích $S$ của tam giác $ABC$ bằng',
      figureId: 'd4-p1-q4',
      options: [
        { label: 'A', content: '$6\\sqrt{6}$.' },
        { label: 'B', content: '$12\\sqrt{6}$.' },
        { label: 'C', content: '$6\\sqrt{3}$.' },
        { label: 'D', content: '$18$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Nửa chu vi $p = \\frac{5 + 6 + 7}{2} = 9$. Theo công thức Heron: $S = \\sqrt{9(9-5)(9-6)(9-7)} = \\sqrt{9\\cdot 4\\cdot 3\\cdot 2} = 6\\sqrt{6}$.',
    },
    {
      id: 'd4-p1-q5',
      number: 5,
      part: 1,
      points: 0.25,
      topic: 'Vectơ',
      prompt:
        'Cho bốn điểm phân biệt $A, B, C, D$. Có bao nhiêu vectơ khác vectơ-không có điểm đầu và điểm cuối là hai trong bốn điểm đã cho?',
      options: [
        { label: 'A', content: '$6$.' },
        { label: 'B', content: '$8$.' },
        { label: 'C', content: '$12$.' },
        { label: 'D', content: '$16$.' },
      ],
      correctAnswer: 'C',
      explanation: 'Có $4$ cách chọn điểm đầu và $3$ cách chọn điểm cuối, nên có $4 \\times 3 = 12$ vectơ.',
    },
    {
      id: 'd4-p1-q6',
      number: 6,
      part: 1,
      points: 0.25,
      topic: 'Quy tắc trọng tâm',
      prompt:
        'Cho tam giác $ABC$ có trọng tâm $G$ và $M$ là một điểm tùy ý trong mặt phẳng. Khẳng định nào sau đây đúng?',
      figureId: 'd4-p1-q6',
      options: [
        { label: 'A', content: '$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = \\vec{0}$.' },
        { label: 'B', content: '$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = \\overrightarrow{MG}$.' },
        { label: 'C', content: '$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{GM}$.' },
        { label: 'D', content: '$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Vì $G$ là trọng tâm $\\Delta ABC$ nên $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$, suy ra với mọi điểm $M$: $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$.',
    },
    {
      id: 'd4-p1-q7',
      number: 7,
      part: 1,
      points: 0.25,
      topic: 'Tọa độ vectơ',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho vectơ $\\vec{u} = 4\\vec{j} - 3\\vec{i}$ (với $\\vec{i}, \\vec{j}$ lần lượt là các vectơ đơn vị trên các trục $Ox$ và $Oy$). Tọa độ của vectơ $\\vec{u}$ là',
      options: [
        { label: 'A', content: '$(4; -3)$.' },
        { label: 'B', content: '$(-3; 4)$.' },
        { label: 'C', content: '$(3; -4)$.' },
        { label: 'D', content: '$(-4; 3)$.' },
      ],
      correctAnswer: 'B',
      explanation: 'Viết lại theo thứ tự $\\vec{i}, \\vec{j}$: $\\vec{u} = -3\\vec{i} + 4\\vec{j} \\Rightarrow \\vec{u} = (-3; 4)$.',
    },
    {
      id: 'd4-p1-q8',
      number: 8,
      part: 1,
      points: 0.25,
      topic: 'Tọa độ trung điểm',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho điểm $A(2; -1)$ và điểm $I(4; 3)$ là trung điểm của đoạn thẳng $AB$. Tọa độ của điểm $B$ là',
      options: [
        { label: 'A', content: '$(3; 1)$.' },
        { label: 'B', content: '$(6; 7)$.' },
        { label: 'C', content: '$(2; 4)$.' },
        { label: 'D', content: '$(10; 5)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        '$x_B = 2x_I - x_A = 2\\cdot 4 - 2 = 6$, $y_B = 2y_I - y_A = 2\\cdot 3 - (-1) = 7$. Vậy $B(6; 7)$.',
    },
    {
      id: 'd4-p1-q9',
      number: 9,
      part: 1,
      points: 0.25,
      topic: 'Vectơ cùng phương',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{a} = (3; -2)$ và $\\vec{b} = (m; 6)$. Giá trị của tham số $m$ để hai vectơ $\\vec{a}$ và $\\vec{b}$ cùng phương là',
      options: [
        { label: 'A', content: '$m = -9$.' },
        { label: 'B', content: '$m = 9$.' },
        { label: 'C', content: '$m = -4$.' },
        { label: 'D', content: '$m = 4$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Hai vectơ $\\vec{a}, \\vec{b}$ cùng phương $\\Leftrightarrow 3\\cdot 6 - (-2)\\cdot m = 0 \\Leftrightarrow 2m = -18 \\Leftrightarrow m = -9$.',
    },
    {
      id: 'd4-p1-q10',
      number: 10,
      part: 1,
      points: 0.25,
      topic: 'Tích vô hướng',
      prompt:
        'Cho tam giác đều $ABC$ có cạnh bằng $4$. Giá trị của tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$ bằng',
      figureId: 'd4-p1-q10',
      options: [
        { label: 'A', content: '$8$.' },
        { label: 'B', content: '$-8$.' },
        { label: 'C', content: '$8\\sqrt{3}$.' },
        { label: 'D', content: '$-8\\sqrt{3}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ là $180^\\circ - 60^\\circ = 120^\\circ$. Do đó $\\overrightarrow{AB} \\cdot \\overrightarrow{BC} = 4 \\cdot 4 \\cdot \\cos 120^\\circ = 16 \\cdot \\left(-\\frac{1}{2}\\right) = -8$.',
    },
    {
      id: 'd4-p1-q11',
      number: 11,
      part: 1,
      points: 0.25,
      topic: 'Số gần đúng',
      prompt:
        'Một phép đo có kết quả gần đúng là $a = 12,468$ với độ chính xác $d = 0,02$. Số quy tròn của số gần đúng $a$ là',
      options: [
        { label: 'A', content: '$12,47$.' },
        { label: 'B', content: '$12,4$.' },
        { label: 'C', content: '$12,5$.' },
        { label: 'D', content: '$12$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Độ chính xác $d = 0,02$ ở hàng phần trăm nên quy tròn $a = 12,468$ đến hàng phần chục (hàng phần mười), được $12,5$.',
    },
    {
      id: 'd4-p1-q12',
      number: 12,
      part: 1,
      points: 0.25,
      topic: 'Khoảng biến thiên',
      prompt:
        'Mẫu số liệu thống kê số ngày nghỉ trong năm của $7$ nhân viên một công ty là: $12; 5; 8; 15; 9; 20; 7$. Khoảng biến thiên của mẫu số liệu trên là',
      options: [
        { label: 'A', content: '$15$.' },
        { label: 'B', content: '$5$.' },
        { label: 'C', content: '$12$.' },
        { label: 'D', content: '$13$.' },
      ],
      correctAnswer: 'A',
      explanation: 'Giá trị lớn nhất $20$, nhỏ nhất $5$. Khoảng biến thiên $R = 20 - 5 = 15$.',
    },
  ],
  part2: [
    {
      id: 'd4-p2-q1',
      number: 1,
      part: 2,
      points: 1,
      topic: 'Tọa độ Oxy & Tích vô hướng',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(-1; 2)$, $B(3; -2)$ và $C(5; 6)$.',
      figureId: 'd4-p2-q1',
      items: [
        {
          key: 'a',
          statement: 'Tọa độ của vectơ $\\overrightarrow{AB}$ là $(4; -4)$ và độ dài cạnh $AB$ bằng $4\\sqrt{2}$.',
          isTrue: true,
          explanation: '$\\overrightarrow{AB} = (4; -4) \\Rightarrow AB = \\sqrt{4^2 + (-4)^2} = 4\\sqrt{2}$.',
        },
        {
          key: 'b',
          statement: 'Tam giác $ABC$ là tam giác có ba góc đều nhọn.',
          isTrue: true,
          explanation:
            '$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = (4; -4)\\cdot(6; 4) = 8 > 0$; $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = (-4; 4)\\cdot(2; 8) = 24 > 0$; $\\overrightarrow{CA}\\cdot\\overrightarrow{CB} = (-6; -4)\\cdot(-2; -8) = 44 > 0$. Cả ba góc đều nhọn.',
        },
        {
          key: 'c',
          statement: 'Diện tích của tam giác $ABC$ bằng $20$.',
          isTrue: true,
          explanation:
            '$AC = 2\\sqrt{13}$, $\\cos A = \\frac{8}{4\\sqrt{2} \\cdot 2\\sqrt{13}} = \\frac{1}{\\sqrt{26}} \\Rightarrow \\sin A = \\frac{5}{\\sqrt{26}} \\Rightarrow S_{\\triangle ABC} = \\frac{1}{2} \\cdot 4\\sqrt{2} \\cdot 2\\sqrt{13} \\cdot \\frac{5}{\\sqrt{26}} = 20$.',
        },
        {
          key: 'd',
          statement:
            'Điểm $M$ thuộc trục hoành $Ox$ sao cho biểu thức $T = |\\overrightarrow{MA} + \\overrightarrow{MB} + 2\\overrightarrow{MC}|$ đạt giá trị nhỏ nhất là $M(2; 0)$.',
          isTrue: false,
          explanation:
            'Gọi $K$ thỏa $\\overrightarrow{KA} + \\overrightarrow{KB} + 2\\overrightarrow{KC} = \\vec{0} \\Rightarrow K(3; 3)$. Khi đó $T = 4MK$ nhỏ nhất khi $M$ là hình chiếu của $K(3; 3)$ lên $Ox$, tức là $M(3; 0) \\neq M(2; 0)$.',
        },
      ],
    },
    {
      id: 'd4-p2-q2',
      number: 2,
      part: 2,
      points: 1,
      topic: 'Thống kê từ bảng tần số',
      prompt:
        'Thời gian tự học trong một tuần (đơn vị: giờ) của $15$ học sinh lớp 10A được thống kê trong bảng tần số sau:',
      table: {
        headers: ['Số giờ tự học', '4', '6', '8', '10', '14', '29'],
        rows: [['Số học sinh', '2', '4', '5', '2', '1', '1']],
      },
      items: [
        {
          key: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu trên là $25$ và mốt của mẫu số liệu là $8$.',
          isTrue: true,
          explanation:
            '$R = 29 - 4 = 25$; giá trị $8$ có tần số lớn nhất là $5$ nên $M_o = 8$.',
        },
        {
          key: 'b',
          statement: 'Tứ phân vị thứ nhất của mẫu số liệu là $Q_{1} = 6$, tứ phân vị thứ ba là $Q_{3} = 10$.',
          isTrue: true,
          explanation:
            'Dãy sắp xếp ($n=15$): $4; 4; 6; 6; 6; 6; 8; 8; 8; 8; 8; 10; 10; 14; 29$. $Q_2 = x_8 = 8$; nửa dưới ($7$ số đầu): $Q_1 = x_4 = 6$; nửa trên ($7$ số cuối): $Q_3 = x_{12} = 10$.',
        },
        {
          key: 'c',
          statement: 'Số trung bình của mẫu số liệu bằng $8$ và số trung vị bằng $8$.',
          isTrue: false,
          explanation:
            'Số trung bình $\\overline{x} = \\frac{4\\cdot 2 + 6\\cdot 4 + 8\\cdot 5 + 10\\cdot 2 + 14 + 29}{15} = \\frac{135}{15} = 9 \\neq 8$; số trung vị $M_e = 8$.',
        },
        {
          key: 'd',
          statement:
            'Mẫu số liệu trên có đúng một giá trị bất thường; nếu loại bỏ giá trị bất thường này khỏi mẫu thì khoảng biến thiên của mẫu số liệu giảm đi $15$ đơn vị.',
          isTrue: true,
          explanation:
            '$\\Delta_Q = 10 - 6 = 4$; ngưỡng dưới $6 - 6 = 0$, ngưỡng trên $10 + 6 = 16$. Có đúng một giá trị bất thường là $29 > 16$. Sau khi loại $29$, khoảng biến thiên mới là $14 - 4 = 10$, giảm $25 - 10 = 15$ đơn vị.',
        },
      ],
    },
  ],
  part3: [
    {
      id: 'd4-p3-q1',
      number: 1,
      part: 3,
      points: 0.5,
      topic: 'Ứng dụng giải tam giác – Tính diện tích',
      prompt:
        'Một công viên có dạng hình tứ giác lồi $ABCD$ với độ dài các cạnh đo được lần lượt là $AB = 50\\text{ m}$, $BC = 30\\text{ m}$, $CD = 50\\text{ m}$, $DA = 80\\text{ m}$ và góc $\\widehat{BAD} = 60^\\circ$. Tính diện tích của công viên đó (đơn vị: $\\text{m}^{2}$, làm tròn kết quả đến hàng đơn vị).',
      figureId: 'd4-p3-q1',
      acceptedAnswers: ['2382'],
      displayAnswer: '2382',
      unit: 'm²',
      explanation:
        'Trong $\\Delta ABD$: $BD = \\sqrt{50^2 + 80^2 - 2\\cdot 50\\cdot 80\\cdot \\cos 60^\\circ} = 70\\text{ (m)}$;\n$S_{ABD} = \\frac{1}{2} \\cdot 50 \\cdot 80 \\cdot \\sin 60^\\circ = 1000\\sqrt{3}\\text{ (m}^2\\text{)}$.\nTrong $\\Delta BCD$: $p = \\frac{30 + 50 + 70}{2} = 75\\text{ (m)} \\Rightarrow S_{BCD} = \\sqrt{75\\cdot 45\\cdot 25\\cdot 5} = 375\\sqrt{3}\\text{ (m}^2\\text{)}$.\nVậy $S_{ABCD} = 1375\\sqrt{3} \\approx 2382\\text{ (m}^2\\text{)}$.',
    },
    {
      id: 'd4-p3-q2',
      number: 2,
      part: 3,
      points: 0.5,
      topic: 'Độ dài vectơ tổng hợp',
      prompt:
        'Cho tam giác đều $ABC$ có cạnh bằng $6$. Gọi $M$ là điểm thỏa mãn đẳng thức vectơ $\\overrightarrow{MA} + 2\\overrightarrow{MB} + 3\\overrightarrow{MC} = \\vec{0}$. Tính độ dài đoạn thẳng $AM$ (làm tròn kết quả đến hàng phần trăm).',
      figureId: 'd4-p3-q2',
      acceptedAnswers: ['4,36', '4.36'],
      displayAnswer: '4,36',
      explanation:
        'Từ $\\overrightarrow{MA} + 2\\overrightarrow{MB} + 3\\overrightarrow{MC} = \\vec{0} \\Rightarrow \\overrightarrow{MA} + 2(\\overrightarrow{MA} + \\overrightarrow{AB}) + 3(\\overrightarrow{MA} + \\overrightarrow{AC}) = \\vec{0} \\Rightarrow \\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AC}$.\nDựng $\\overrightarrow{AE} = \\frac{1}{3}\\overrightarrow{AB}$ ($AE = 2$), $\\overrightarrow{AF} = \\frac{1}{2}\\overrightarrow{AC}$ ($AF = 3$) và hình bình hành $AEMF$ có $\\widehat{AEM} = 120^\\circ$.\nSuy ra $AM = \\sqrt{2^2 + 3^2 - 2\\cdot 2\\cdot 3\\cdot \\cos 120^\\circ} = \\sqrt{19} \\approx 4,36$.',
    },
    {
      id: 'd4-p3-q3',
      number: 3,
      part: 3,
      points: 0.5,
      topic: 'Tích vô hướng – Công của trọng lực',
      prompt:
        'Một xe đẩy hàng có trọng lượng $P = 600\\text{ N}$ trượt thẳng từ đỉnh xuống hết một con dốc phẳng dài $15\\text{ m}$ hợp với phương nằm ngang một góc $30^\\circ$. Tính công do trọng lực $\\vec{P}$ (có phương thẳng đứng hướng xuống) sinh ra trên đoạn dốc đó (đơn vị: Jun).',
      figureId: 'd4-p3-q3',
      acceptedAnswers: ['4500'],
      displayAnswer: '4500',
      unit: 'J',
      explanation:
        'Góc giữa trọng lực $\\vec{P}$ (thẳng đứng hướng xuống) và độ dịch chuyển $\\vec{d}$ dọc theo dốc là $90^\\circ - 30^\\circ = 60^\\circ$.\nCông của trọng lực: $A = P \\cdot d \\cdot \\cos 60^\\circ = 600 \\cdot 15 \\cdot \\frac{1}{2} = 4500\\text{ (J)}$.',
    },
    {
      id: 'd4-p3-q4',
      number: 4,
      part: 3,
      points: 0.5,
      topic: 'Số trung vị từ bảng tần số',
      prompt:
        'Kết quả điểm kiểm tra môn Tiếng Anh của $28$ học sinh được thống kê trong bảng tần số sau:',
      table: {
        headers: ['Điểm', '5', '6', '7', '8', '9', '10'],
        rows: [['Số học sinh', '2', '5', '7', '8', '4', '2']],
      },
      acceptedAnswers: ['7,5', '7.5', '15/2'],
      displayAnswer: '7,5',
      explanation:
        'Cỡ mẫu $n = 28$. Theo thứ tự không giảm: $x_1..x_2 = 5$; $x_3..x_7 = 6$; $x_8..x_{14} = 7$; $x_{15}..x_{22} = 8$.\nVậy số trung vị là $M_e = \\frac{x_{14} + x_{15}}{2} = \\frac{7 + 8}{2} = 7,5$.',
    },
  ],
  part4: [
    {
      id: 'd4-p4-q1',
      number: 1,
      part: 4,
      points: 0.75,
      topic: 'Chứng minh đẳng thức vectơ',
      prompt: 'Chứng minh các đẳng thức vectơ sau:',
      subPrompts: [
        {
          key: 'a',
          text: 'Cho bốn điểm bất kì $A, B, C, D$. Chứng minh rằng: $\\overrightarrow{AB} + \\overrightarrow{CD} = \\overrightarrow{AD} + \\overrightarrow{CB}$.',
        },
        {
          key: 'b',
          text: 'Cho sáu điểm bất kì $A, B, C, D, E, F$. Chứng minh rằng: $\\overrightarrow{AB} + \\overrightarrow{CD} + \\overrightarrow{EF} = \\overrightarrow{AF} + \\overrightarrow{CB} + \\overrightarrow{ED}$.',
        },
      ],
      solutionSteps: [
        'a) Sử dụng quy tắc ba điểm: $\\overrightarrow{AB} + \\overrightarrow{CD} = (\\overrightarrow{AD} + \\overrightarrow{DB}) + (\\overrightarrow{CB} + \\overrightarrow{BD}) = \\overrightarrow{AD} + \\overrightarrow{CB} + (\\overrightarrow{DB} + \\overrightarrow{BD}) = \\overrightarrow{AD} + \\overrightarrow{CB}$ (đpcm).',
        'b) Tương tự: $\\overrightarrow{AB} + \\overrightarrow{CD} + \\overrightarrow{EF} = (\\overrightarrow{AF} + \\overrightarrow{FB}) + (\\overrightarrow{CB} + \\overrightarrow{BD}) + (\\overrightarrow{ED} + \\overrightarrow{DF})$.',
        '$= (\\overrightarrow{AF} + \\overrightarrow{CB} + \\overrightarrow{ED}) + (\\overrightarrow{FB} + \\overrightarrow{BD} + \\overrightarrow{DF}) = \\overrightarrow{AF} + \\overrightarrow{CB} + \\overrightarrow{ED} + \\vec{0} = \\overrightarrow{AF} + \\overrightarrow{CB} + \\overrightarrow{ED}$ (đpcm).',
      ],
      finalAnswer: 'Đẳng thức được chứng minh',
      rubric: [
        {
          id: 'd4-p4-q1-r1',
          description: 'Câu a) Chèn đúng điểm $D$ và $B$ để chứng minh $\\overrightarrow{AB} + \\overrightarrow{CD} = \\overrightarrow{AD} + \\overrightarrow{CB}$.',
          points: 0.25,
        },
        {
          id: 'd4-p4-q1-r2',
          description: 'Câu b) Tách đúng $\\overrightarrow{AB} = \\overrightarrow{AF}+\\overrightarrow{FB}$, $\\overrightarrow{CD} = \\overrightarrow{CB}+\\overrightarrow{BD}$, $\\overrightarrow{EF} = \\overrightarrow{ED}+\\overrightarrow{DF}$.',
          points: 0.25,
        },
        {
          id: 'd4-p4-q1-r3',
          description: 'Nhóm $\\overrightarrow{FB} + \\overrightarrow{BD} + \\overrightarrow{DF} = \\vec{0}$ (hoặc biến đổi tương đương) để hoàn tất chứng minh.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd4-p4-q2',
      number: 2,
      part: 4,
      points: 0.75,
      topic: 'Cân bằng lực – Vectơ',
      prompt:
        'Một chiếc đèn trang trí có trọng lượng $P = 100\\text{ N}$ được treo đứng yên tại điểm $O$ bằng hai sợi dây cáp mảnh không dãn $OA$ và $OB$ gắn vào trần nhà nằm ngang sao cho góc tạo bởi hai dây với trần nhà lần lượt là $\\widehat{OAB} = 30^\\circ$ và $\\widehat{OBA} = 60^\\circ$. Tính độ lớn lực căng trên mỗi sợi dây $OA$ và $OB$ (làm tròn kết quả đến hàng phần mười theo đơn vị Niutơn nếu cần).',
      figureId: 'd4-p4-q2',
      solutionSteps: [
        'Gọi $\\vec{T}_{1}, \\vec{T}_{2}$ là lực căng dây $OA, OB$. Vì đèn đứng yên nên $\\vec{T}_{1} + \\vec{T}_{2} + \\vec{P} = \\vec{0} \\Rightarrow \\vec{T}_{1} + \\vec{T}_{2} = -\\vec{P}$.',
        'Trong $\\Delta OAB$: $\\widehat{AOB} = 180^\\circ - 30^\\circ - 60^\\circ = 90^\\circ$. Dựng hình chữ nhật $OCDE$ với $\\overrightarrow{OC} = \\vec{T}_{1}$, $\\overrightarrow{OE} = \\vec{T}_{2}$, $\\overrightarrow{OD} = -\\vec{P}$ ($OD = 100$).',
        'Ta có $\\widehat{COD} = 60^\\circ$, $\\widehat{EOD} = 30^\\circ$, suy ra $T_{1} = 100\\cos 60^\\circ = 50\\text{ (N)}$ và $T_{2} = 100\\cos 30^\\circ = 50\\sqrt{3} \\approx 86,6\\text{ (N)}$.',
      ],
      finalAnswer: '$T_1 = 50\\text{ N}$, $T_2 = 50\\sqrt{3} \\approx 86,6\\text{ N}$',
      rubric: [
        {
          id: 'd4-p4-q2-r1',
          description: 'Viết điều kiện cân bằng $\\vec{T}_1 + \\vec{T}_2 = -\\vec{P}$.',
          points: 0.25,
        },
        {
          id: 'd4-p4-q2-r2',
          description: 'Nhận biết $\\widehat{AOB} = 90^\\circ$ và dựng hình chữ nhật hợp lực $OCDE$.',
          points: 0.25,
        },
        {
          id: 'd4-p4-q2-r3',
          description: 'Tính đúng $T_1 = 50\\text{ N}$ và $T_2 = 50\\sqrt{3} \\approx 86,6\\text{ N}$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd4-p4-q3',
      number: 3,
      part: 4,
      points: 0.75,
      topic: 'Tọa độ Oxy & Chân đường cao',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(1; 6)$, $B(-1; 2)$ và $C(8; 5)$. Tìm tọa độ chân đường cao $H$ kẻ từ đỉnh $A$ xuống cạnh $BC$ của tam giác $ABC$, từ đó tính diện tích tam giác $ABC$.',
      figureId: 'd4-p4-q3',
      solutionSteps: [
        '$\\overrightarrow{BC} = (9; 3)$. Vì $H \\in BC$ nên $\\overrightarrow{BH} = k\\overrightarrow{BC} \\Rightarrow H(9k - 1; 3k + 2)$, suy ra $\\overrightarrow{AH} = (9k - 2; 3k - 4)$.',
        'Vì $AH \\perp BC \\Rightarrow \\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0 \\Leftrightarrow 9(9k - 2) + 3(3k - 4) = 0 \\Leftrightarrow 90k = 30 \\Leftrightarrow k = \\frac{1}{3} \\Rightarrow H(2; 3)$.',
        'Khi đó $AH = \\sqrt{1^{2} + (-3)^{2}} = \\sqrt{10}$, $BC = \\sqrt{9^{2} + 3^{2}} = 3\\sqrt{10} \\Rightarrow S_{\\triangle ABC} = \\frac{1}{2}AH \\cdot BC = \\frac{1}{2} \\cdot \\sqrt{10} \\cdot 3\\sqrt{10} = 15$.',
      ],
      finalAnswer: '$H(2; 3)$, $S_{\\triangle ABC} = 15$',
      rubric: [
        {
          id: 'd4-p4-q3-r1',
          description: 'Tham số hóa điểm $H \\in BC$ theo $\\overrightarrow{BH} = k\\overrightarrow{BC}$ và tính $\\overrightarrow{AH}$.',
          points: 0.25,
        },
        {
          id: 'd4-p4-q3-r2',
          description: 'Giải $\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0 \\Rightarrow k = \\frac{1}{3} \\Rightarrow H(2; 3)$.',
          points: 0.25,
        },
        {
          id: 'd4-p4-q3-r3',
          description: 'Tính đúng $AH = \\sqrt{10}$, $BC = 3\\sqrt{10}$ và $S_{\\triangle ABC} = 15$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd4-p4-q4',
      number: 4,
      part: 4,
      points: 0.75,
      topic: 'Tích vô hướng & Trung tuyến',
      prompt: 'Cho tam giác $ABC$ có $AB = 6$, $AC = 10$ và $BC = 14$.',
      figureId: 'd4-p4-q4',
      subPrompts: [
        { key: 'a', text: 'Tính tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$, từ đó suy ra số đo góc $\\widehat{BAC}$.' },
        { key: 'b', text: 'Gọi $M$ là trung điểm của cạnh $BC$. Tính tích vô hướng $\\overrightarrow{AM} \\cdot \\overrightarrow{BC}$.' },
      ],
      solutionSteps: [
        'a) Từ $BC^{2} = (\\overrightarrow{AC} - \\overrightarrow{AB})^{2} = AC^{2} + AB^{2} - 2\\overrightarrow{AB} \\cdot \\overrightarrow{AC} \\Rightarrow \\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\frac{6^{2} + 10^{2} - 14^{2}}{2} = -30$.',
        'Suy ra $\\cos \\widehat{BAC} = \\frac{-30}{6 \\cdot 10} = -\\frac{1}{2} \\Rightarrow \\widehat{BAC} = 120^\\circ$.',
        'b) $\\overrightarrow{AM} \\cdot \\overrightarrow{BC} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC}) \\cdot (\\overrightarrow{AC} - \\overrightarrow{AB}) = \\frac{1}{2}(AC^{2} - AB^{2}) = \\frac{100 - 36}{2} = 32$.',
      ],
      finalAnswer: 'a) $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = -30$, $\\widehat{BAC} = 120^\\circ$; b) $\\overrightarrow{AM} \\cdot \\overrightarrow{BC} = 32$',
      rubric: [
        {
          id: 'd4-p4-q4-r1',
          description: 'Câu a) Tính đúng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = -30$.',
          points: 0.25,
        },
        {
          id: 'd4-p4-q4-r2',
          description: 'Câu a) Suy ra $\\cos \\widehat{BAC} = -\\frac{1}{2} \\Rightarrow \\widehat{BAC} = 120^\\circ$.',
          points: 0.25,
        },
        {
          id: 'd4-p4-q4-r3',
          description: 'Câu b) Biến đổi và tính đúng $\\overrightarrow{AM} \\cdot \\overrightarrow{BC} = 32$.',
          points: 0.25,
        },
      ],
    },
  ],
};
