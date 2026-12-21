import type { ExamData } from '../types/exam';

export const EXAM_03: ExamData = {
  id: 'de-03',
  code: 'ĐỀ SỐ 03',
  title: 'Đề ôn tập Cuối Học kì I – Đề số 03',
  subtitle: 'Môn Toán – Lớp 10 • Đề chuẩn cấu trúc 4 phần',
  schoolYear: 'Năm học 2026 – 2027',
  durationMinutes: 90,
  totalPoints: 10,
  topics: ['Mệnh đề & Tập hợp', 'Định lí sin/côsin', 'Vectơ & Tọa độ Oxy', 'Thống kê'],
  part1: [
    {
      id: 'd3-p1-q1',
      number: 1,
      part: 1,
      points: 0.25,
      topic: 'Mệnh đề',
      prompt: 'Trong các phát biểu sau, phát biểu nào là một mệnh đề toán học?',
      options: [
        { label: 'A', content: '$x^{2} - 4 = 0$ với $x \\in \\mathbb{R}$.' },
        { label: 'B', content: 'Số $17$ là số nguyên tố.' },
        { label: 'C', content: 'Hôm nay trời có mưa không?' },
        { label: 'D', content: 'Hãy cố gắng học tập thật tốt!' },
      ],
      correctAnswer: 'B',
      explanation:
        '"Số $17$ là số nguyên tố" là một khẳng định toán học có tính đúng sai xác định (đúng), nên là mệnh đề toán học. A là mệnh đề chứa biến, C là câu hỏi, D là câu cầu khiến.',
    },
    {
      id: 'd3-p1-q2',
      number: 2,
      part: 1,
      points: 0.25,
      topic: 'Tập hợp',
      prompt: 'Cho hai tập hợp $A = [-2; 5)$ và $B = (1; 7]$. Tập hợp $A \\setminus B$ bằng',
      options: [
        { label: 'A', content: '$[-2; 1)$.' },
        { label: 'B', content: '$(1; 5)$.' },
        { label: 'C', content: '$[-2; 1]$.' },
        { label: 'D', content: '$[5; 7]$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Hiệu $A \\setminus B$ gồm các phần tử thuộc $A = [-2; 5)$ nhưng không thuộc $B = (1; 7]$. Vì $1 \\notin B$ nên $1 \\in A \\setminus B$. Vậy $A \\setminus B = [-2; 1]$.',
    },
    {
      id: 'd3-p1-q3',
      number: 3,
      part: 1,
      points: 0.25,
      topic: 'Định lí sin',
      prompt:
        'Cho tam giác $ABC$ có $BC = a$, $AC = b$, $AB = c$ và $R$ là bán kính đường tròn ngoại tiếp tam giác $ABC$. Khẳng định nào sau đây đúng?',
      options: [
        { label: 'A', content: '$\\frac{a}{\\sin A} = R$.' },
        { label: 'B', content: '$\\frac{b}{\\cos B} = 2R$.' },
        { label: 'C', content: '$c = 2R\\cos C$.' },
        { label: 'D', content: '$a = 2R\\sin A$.' },
      ],
      correctAnswer: 'D',
      explanation: 'Theo định lí sin: $\\frac{a}{\\sin A} = 2R \\Leftrightarrow a = 2R\\sin A$.',
    },
    {
      id: 'd3-p1-q4',
      number: 4,
      part: 1,
      points: 0.25,
      topic: 'Định lí côsin',
      prompt: 'Cho tam giác $ABC$ có $b = 3$, $c = 5$ và $\\widehat{A} = 120^\\circ$. Độ dài cạnh $a$ bằng',
      figureId: 'd3-p1-q4',
      options: [
        { label: 'A', content: '$\\sqrt{19}$.' },
        { label: 'B', content: '$7$.' },
        { label: 'C', content: '$\\sqrt{34}$.' },
        { label: 'D', content: '$49$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Theo định lí côsin: $a^2 = b^2 + c^2 - 2bc\\cos A = 3^2 + 5^2 - 2\\cdot 3\\cdot 5\\cdot \\cos 120^\\circ = 9 + 25 + 15 = 49 \\Rightarrow a = 7$.',
    },
    {
      id: 'd3-p1-q5',
      number: 5,
      part: 1,
      points: 0.25,
      topic: 'Vectơ',
      prompt:
        'Cho lục giác đều $ABCDEF$ tâm $O$. Số các vectơ khác vectơ-không cùng phương với vectơ $\\overrightarrow{OC}$ có điểm đầu và điểm cuối là các đỉnh của lục giác đã cho là',
      figureId: 'd3-p1-q5',
      options: [
        { label: 'A', content: '$3$.' },
        { label: 'B', content: '$4$.' },
        { label: 'C', content: '$6$.' },
        { label: 'D', content: '$2$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Các đường thẳng song song hoặc trùng với đường thẳng $OC$ đi qua các đỉnh của lục giác là $FC$, $AB$, $ED$. Trên mỗi đường thẳng chọn được $2$ vectơ ngược hướng nhau ($\\overrightarrow{FC}, \\overrightarrow{CF}, \\overrightarrow{AB}, \\overrightarrow{BA}, \\overrightarrow{ED}, \\overrightarrow{DE}$), tổng cộng $6$ vectơ.',
    },
    {
      id: 'd3-p1-q6',
      number: 6,
      part: 1,
      points: 0.25,
      topic: 'Độ dài vectơ',
      prompt:
        'Cho hình chữ nhật $ABCD$ có $AB = 6$ và $AD = 8$. Độ dài của vectơ $\\overrightarrow{AB} - \\overrightarrow{AD}$ bằng',
      figureId: 'd3-p1-q6',
      options: [
        { label: 'A', content: '$10$.' },
        { label: 'B', content: '$14$.' },
        { label: 'C', content: '$2$.' },
        { label: 'D', content: '$2\\sqrt{7}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        '$|\\overrightarrow{AB} - \\overrightarrow{AD}| = |\\overrightarrow{DB}| = DB = \\sqrt{AB^2 + AD^2} = \\sqrt{6^2 + 8^2} = 10$.',
    },
    {
      id: 'd3-p1-q7',
      number: 7,
      part: 1,
      points: 0.25,
      topic: 'Tọa độ vectơ',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho điểm $M(3; -5)$. Biểu diễn vectơ $\\overrightarrow{OM}$ theo hai vectơ đơn vị $\\vec{i}, \\vec{j}$ là',
      figureId: 'd3-p1-q7',
      options: [
        { label: 'A', content: '$\\overrightarrow{OM} = -3\\vec{i} + 5\\vec{j}$.' },
        { label: 'B', content: '$\\overrightarrow{OM} = 3\\vec{i} + 5\\vec{j}$.' },
        { label: 'C', content: '$\\overrightarrow{OM} = 3\\vec{i} - 5\\vec{j}$.' },
        { label: 'D', content: '$\\overrightarrow{OM} = -5\\vec{i} + 3\\vec{j}$.' },
      ],
      correctAnswer: 'C',
      explanation: 'Điểm $M(3; -5)$ nên $\\overrightarrow{OM} = 3\\vec{i} - 5\\vec{j}$.',
    },
    {
      id: 'd3-p1-q8',
      number: 8,
      part: 1,
      points: 0.25,
      topic: 'Tọa độ vectơ',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{a} = (2; -1)$ và $\\vec{b} = (-3; 4)$. Tọa độ của vectơ $\\vec{u} = 2\\vec{a} + \\vec{b}$ là',
      options: [
        { label: 'A', content: '$(1; 2)$.' },
        { label: 'B', content: '$(-1; 3)$.' },
        { label: 'C', content: '$(7; -6)$.' },
        { label: 'D', content: '$(1; -2)$.' },
      ],
      correctAnswer: 'A',
      explanation: '$\\vec{u} = 2(2; -1) + (-3; 4) = (4 - 3; -2 + 4) = (1; 2)$.',
    },
    {
      id: 'd3-p1-q9',
      number: 9,
      part: 1,
      points: 0.25,
      topic: 'Khoảng cách giữa hai điểm',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(1; -4)$ và $B(-5; 4)$. Độ dài đoạn thẳng $AB$ bằng',
      options: [
        { label: 'A', content: '$100$.' },
        { label: 'B', content: '$10$.' },
        { label: 'C', content: '$2\\sqrt{5}$.' },
        { label: 'D', content: '$14$.' },
      ],
      correctAnswer: 'B',
      explanation: '$\\overrightarrow{AB} = (-6; 8) \\Rightarrow AB = \\sqrt{(-6)^2 + 8^2} = 10$.',
    },
    {
      id: 'd3-p1-q10',
      number: 10,
      part: 1,
      points: 0.25,
      topic: 'Góc giữa hai vectơ',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{a} = (1; 2)$ và $\\vec{b} = (3; 1)$. Số đo góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ bằng',
      options: [
        { label: 'A', content: '$30^\\circ$.' },
        { label: 'B', content: '$60^\\circ$.' },
        { label: 'C', content: '$135^\\circ$.' },
        { label: 'D', content: '$45^\\circ$.' },
      ],
      correctAnswer: 'D',
      explanation:
        '$\\cos(\\vec{a}, \\vec{b}) = \\frac{1\\cdot 3 + 2\\cdot 1}{\\sqrt{1^2+2^2}\\cdot\\sqrt{3^2+1^2}} = \\frac{5}{\\sqrt{5}\\cdot\\sqrt{10}} = \\frac{1}{\\sqrt{2}} \\Rightarrow (\\vec{a}, \\vec{b}) = 45^\\circ$.',
    },
    {
      id: 'd3-p1-q11',
      number: 11,
      part: 1,
      points: 0.25,
      topic: 'Số gần đúng',
      prompt:
        'Cho số gần đúng $a = 2,3478$ với độ chính xác $d = 0,005$. Số quy tròn của số gần đúng $a$ là',
      options: [
        { label: 'A', content: '$2,34$.' },
        { label: 'B', content: '$2,35$.' },
        { label: 'C', content: '$2,3$.' },
        { label: 'D', content: '$2,348$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Độ chính xác $d = 0,005$ ở hàng phần nghìn nên quy tròn số $a$ đến hàng phần trăm, được $2,35$.',
    },
    {
      id: 'd3-p1-q12',
      number: 12,
      part: 1,
      points: 0.25,
      topic: 'Độ lệch chuẩn',
      prompt: 'Cho mẫu số liệu: $7; 9; 10; 11; 13$. Độ lệch chuẩn của mẫu số liệu trên bằng',
      options: [
        { label: 'A', content: '$4$.' },
        { label: 'B', content: '$20$.' },
        { label: 'C', content: '$\\sqrt{5}$.' },
        { label: 'D', content: '$2$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Số trung bình $\\overline{x} = 10$. Phương sai $s^2 = \\frac{(-3)^2 + (-1)^2 + 0^2 + 1^2 + 3^2}{5} = \\frac{20}{5} = 4 \\Rightarrow s = \\sqrt{4} = 2$.',
    },
  ],
  part2: [
    {
      id: 'd3-p2-q1',
      number: 1,
      part: 2,
      points: 1,
      topic: 'Tam giác trong mặt phẳng Oxy',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(-2; 6)$, $B(5; 5)$ và $C(1; -3)$.',
      figureId: 'd3-p2-q1',
      items: [
        {
          key: 'a',
          statement: 'Tọa độ của vectơ $\\overrightarrow{AB}$ là $(7; -1)$ và độ dài cạnh $AB$ bằng $5\\sqrt{2}$.',
          isTrue: true,
          explanation:
            '$\\overrightarrow{AB} = (5 - (-2); 5 - 6) = (7; -1) \\Rightarrow AB = \\sqrt{7^2 + (-1)^2} = \\sqrt{50} = 5\\sqrt{2}$.',
        },
        {
          key: 'b',
          statement: 'Ba điểm $A, B, C$ không thẳng hàng và $\\cos \\widehat{BAC} = \\frac{\\sqrt{5}}{5}$.',
          isTrue: true,
          explanation:
            '$\\overrightarrow{AC} = (3; -9)$ không cùng phương với $\\overrightarrow{AB} = (7; -1)$ (vì $7\\cdot(-9) \\neq (-1)\\cdot 3$) nên $A, B, C$ không thẳng hàng. Ta có $AC = 3\\sqrt{10}$, $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 7\\cdot 3 + (-1)\\cdot(-9) = 30 \\Rightarrow \\cos \\widehat{BAC} = \\frac{30}{5\\sqrt{2} \\cdot 3\\sqrt{10}} = \\frac{\\sqrt{5}}{5}$.',
        },
        {
          key: 'c',
          statement: 'Diện tích của tam giác $ABC$ bằng $60$.',
          isTrue: false,
          explanation:
            '$\\sin \\widehat{BAC} = \\sqrt{1 - \\frac{1}{5}} = \\frac{2\\sqrt{5}}{5} \\Rightarrow S_{\\triangle ABC} = \\frac{1}{2} \\cdot 5\\sqrt{2} \\cdot 3\\sqrt{10} \\cdot \\frac{2\\sqrt{5}}{5} = 30 \\neq 60$.',
        },
        {
          key: 'd',
          statement: 'Trực tâm $H$ của tam giác $ABC$ có tọa độ là $(2; 4)$.',
          isTrue: true,
          explanation:
            'Với $H(2; 4)$: $\\overrightarrow{AH} = (4; -2)$, $\\overrightarrow{BC} = (-4; -8) \\Rightarrow \\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$; $\\overrightarrow{BH} = (-3; -1)$, $\\overrightarrow{AC} = (3; -9) \\Rightarrow \\overrightarrow{BH} \\cdot \\overrightarrow{AC} = 0$. Vậy $H(2; 4)$ là trực tâm $\\Delta ABC$.',
        },
      ],
    },
    {
      id: 'd3-p2-q2',
      number: 2,
      part: 2,
      points: 1,
      topic: 'Thống kê – Tứ phân vị & Giá trị bất thường',
      prompt:
        'Nhiệt độ cao nhất trong ngày (đơn vị: °C) đo được tại một trạm quan trắc trong $10$ ngày liên tiếp được ghi lại như sau: $18; 25; 15; 21; 16; 35; 12; 22; 16; 20$.',
      items: [
        {
          key: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu trên là $23$.',
          isTrue: true,
          explanation:
            'Sắp xếp mẫu không giảm ($n=10$): $12; 15; 16; 16; 18; 20; 21; 22; 25; 35$. Khoảng biến thiên $R = 35 - 12 = 23$.',
        },
        {
          key: 'b',
          statement: 'Tứ phân vị thứ nhất của mẫu số liệu là $Q_{1} = 16$ và tứ phân vị thứ ba là $Q_{3} = 22$.',
          isTrue: true,
          explanation:
            'Nửa dưới ($5$ số đầu): $12; 15; 16; 16; 18 \\Rightarrow Q_1 = 16$. Nửa trên ($5$ số cuối): $20; 21; 22; 25; 35 \\Rightarrow Q_3 = 22$.',
        },
        {
          key: 'c',
          statement: 'Số trung bình của mẫu số liệu trên bằng $20$ và số trung vị bằng $18$.',
          isTrue: false,
          explanation:
            'Số trung bình $\\overline{x} = \\frac{200}{10} = 20$; số trung vị $M_e = \\frac{18 + 20}{2} = 19 \\neq 18$.',
        },
        {
          key: 'd',
          statement: 'Mẫu số liệu trên có đúng một giá trị bất thường là $35$.',
          isTrue: true,
          explanation:
            'Khoảng tứ phân vị $\\Delta_Q = 22 - 16 = 6$. Ngưỡng dưới: $16 - 1,5\\cdot 6 = 7$; ngưỡng trên: $22 + 1,5\\cdot 6 = 31$. Chỉ có $35 \\notin [7; 31]$ nên $35$ là giá trị bất thường duy nhất.',
        },
      ],
    },
  ],
  part3: [
    {
      id: 'd3-p3-q1',
      number: 1,
      part: 3,
      points: 0.5,
      topic: 'Đo đạc thực tế – Định lí sin & côsin',
      prompt:
        'Để đo khoảng cách giữa hai cột mốc $A$ và $B$ ở hai phía bên kia một bờ sông (không thể đo trực tiếp), người ta chọn hai điểm $C, D$ nằm trên cùng một bờ sông sao cho $CD = 60\\text{ m}$ và $A, B$ nằm cùng một phía đối với đường thẳng $CD$. Bằng giác kế, người ta đo được $\\widehat{ACD} = 75^\\circ$, $\\widehat{ADC} = 60^\\circ$, $\\widehat{BCD} = 30^\\circ$ và $\\widehat{BDC} = 90^\\circ$. Tính khoảng cách $AB$ (đơn vị: mét, làm tròn kết quả đến hàng phần mười).',
      figureId: 'd3-p3-q1',
      acceptedAnswers: ['54,8', '54.8'],
      displayAnswer: '54,8',
      unit: 'm',
      explanation:
        'Trong $\\Delta ACD$: $\\widehat{CAD} = 180^\\circ - 75^\\circ - 60^\\circ = 45^\\circ$. Theo định lí sin:\n$$AC = \\frac{60\\sin 60^\\circ}{\\sin 45^\\circ} = 30\\sqrt{6}\\text{ (m)}.$$\nTrong $\\Delta BCD$ vuông tại $D$: $BC = \\frac{60}{\\cos 30^\\circ} = 40\\sqrt{3}\\text{ (m)}$.\nVì $\\widehat{ACB} = 75^\\circ - 30^\\circ = 45^\\circ$, theo định lí côsin trong $\\Delta ABC$:\n$$AB = \\sqrt{(30\\sqrt{6})^2 + (40\\sqrt{3})^2 - 2\\cdot 30\\sqrt{6}\\cdot 40\\sqrt{3}\\cdot \\cos 45^\\circ} = \\sqrt{5400 + 4800 - 7200} = \\sqrt{3000} \\approx 54,8\\text{ (m)}.$$',
    },
    {
      id: 'd3-p3-q2',
      number: 2,
      part: 3,
      points: 0.5,
      topic: 'Phân tích vectơ & Thẳng hàng',
      prompt:
        'Cho tam giác $ABC$. Lấy điểm $M$ trên cạnh $AB$ sao cho $AM = \\frac{1}{4}AB$, điểm $N$ trên cạnh $AC$ sao cho $AN = \\frac{1}{3}AC$. Gọi $I$ là trung điểm của đoạn thẳng $MN$; đường thẳng $AI$ cắt cạnh $BC$ tại $P$. Biết $\\overrightarrow{BP} = k\\overrightarrow{BC}$, tính giá trị của $k$ (làm tròn kết quả đến hàng phần trăm).',
      figureId: 'd3-p3-q2',
      acceptedAnswers: ['0,57', '0.57', '4/7'],
      displayAnswer: '0,57',
      explanation:
        'Ta có $\\overrightarrow{AI} = \\frac{1}{2}(\\overrightarrow{AM} + \\overrightarrow{AN}) = \\frac{1}{8}\\overrightarrow{AB} + \\frac{1}{6}\\overrightarrow{AC}$.\nMặt khác $\\overrightarrow{AP} = \\overrightarrow{AB} + k\\overrightarrow{BC} = (1 - k)\\overrightarrow{AB} + k\\overrightarrow{AC}$.\nVì $A, I, P$ thẳng hàng nên $\\frac{1 - k}{1/8} = \\frac{k}{1/6} \\Leftrightarrow 8(1 - k) = 6k \\Leftrightarrow 14k = 8 \\Leftrightarrow k = \\frac{4}{7} \\approx 0,57$.',
    },
    {
      id: 'd3-p3-q3',
      number: 3,
      part: 3,
      points: 0.5,
      topic: 'Tích vô hướng – Công cơ học',
      prompt:
        'Một người kéo một xe đẩy đi được quãng đường $40\\text{ m}$ trên mặt phẳng nằm ngang, sinh ra một công bằng $2400\\text{ J}$. Biết lực kéo không đổi $\\vec{F}$ hợp với hướng dịch chuyển của xe một góc $60^\\circ$. Tính cường độ của lực $\\vec{F}$ (đơn vị: Niutơn).',
      figureId: 'd3-p3-q3',
      acceptedAnswers: ['120'],
      displayAnswer: '120',
      unit: 'N',
      explanation:
        'Công sinh bởi lực $\\vec{F}$: $A = F \\cdot d \\cdot \\cos \\alpha \\Leftrightarrow 2400 = F \\cdot 40 \\cdot \\cos 60^\\circ \\Leftrightarrow 2400 = 20F \\Leftrightarrow F = 120\\text{ (N)}$.',
    },
    {
      id: 'd3-p3-q4',
      number: 4,
      part: 3,
      points: 0.5,
      topic: 'Số trung bình cộng',
      prompt:
        'Trong một bài kiểm tra môn Toán, điểm trung bình của $25$ học sinh tổ 1 và tổ 2 là $7,8$; điểm trung bình của $15$ học sinh tổ 3 và tổ 4 là $8,6$. Tính điểm trung bình của cả $40$ học sinh đó (kết quả viết dưới dạng số thập phân).',
      acceptedAnswers: ['8,1', '8.1', '324/40', '81/10'],
      displayAnswer: '8,1',
      explanation:
        'Điểm trung bình của cả $40$ học sinh:\n$$\\overline{x} = \\frac{25 \\cdot 7,8 + 15 \\cdot 8,6}{25 + 15} = \\frac{195 + 129}{40} = \\frac{324}{40} = 8,1.$$',
    },
  ],
  part4: [
    {
      id: 'd3-p4-q1',
      number: 1,
      part: 4,
      points: 0.75,
      topic: 'Vectơ trong hình thoi',
      prompt: 'Cho hình thoi $ABCD$ có tâm $O$, cạnh bằng $a$ và $\\widehat{BAD} = 60^\\circ$.',
      figureId: 'd3-p4-q1',
      subPrompts: [
        { key: 'a', text: 'Rút gọn biểu thức vectơ $\\vec{u} = \\overrightarrow{AB} + \\overrightarrow{CD} + \\overrightarrow{BC} + \\overrightarrow{DA}$.' },
        { key: 'b', text: 'Tính độ dài của hai vectơ $\\vec{v} = \\overrightarrow{AB} + \\overrightarrow{AD}$ và $\\vec{w} = \\overrightarrow{AB} - \\overrightarrow{AD}$ theo $a$.' },
      ],
      solutionSteps: [
        'a) $\\vec{u} = (\\overrightarrow{AB} + \\overrightarrow{BC}) + (\\overrightarrow{CD} + \\overrightarrow{DA}) = \\overrightarrow{AC} + \\overrightarrow{CA} = \\vec{0}$.',
        'b) Theo quy tắc hình bình hành: $\\vec{v} = \\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$. Vì $ABCD$ là hình thoi cạnh $a$ và $\\widehat{BAD} = 60^\\circ$ nên $\\Delta ABD$ đều cạnh $a \\Rightarrow AO = \\frac{a\\sqrt{3}}{2} \\Rightarrow |\\vec{v}| = AC = a\\sqrt{3}$.',
        'Ta có $\\vec{w} = \\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB} \\Rightarrow |\\vec{w}| = DB = a$.',
      ],
      finalAnswer: 'a) $\\vec{u} = \\vec{0}$; b) $|\\vec{v}| = a\\sqrt{3}$, $|\\vec{w}| = a$',
      rubric: [
        {
          id: 'd3-p4-q1-r1',
          description: 'Câu a) Nhóm và rút gọn đúng được $\\vec{u} = \\vec{0}$.',
          points: 0.25,
        },
        {
          id: 'd3-p4-q1-r2',
          description: 'Câu b) Tính đúng $|\\vec{v}| = AC = a\\sqrt{3}$.',
          points: 0.25,
        },
        {
          id: 'd3-p4-q1-r3',
          description: 'Câu b) Tính đúng $|\\vec{w}| = DB = a$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd3-p4-q2',
      number: 2,
      part: 4,
      points: 0.75,
      topic: 'Tổng hợp vận tốc – Định lí côsin',
      prompt:
        'Một chiếc ca nô xuất phát từ bến $A$ chạy trên một dòng sông với vận tốc riêng $\\vec{v}_{1}$ có độ lớn $10\\text{ km/h}$ theo hướng hợp với hướng dòng chảy $\\vec{v}_{2}$ của con sông một góc $120^\\circ$. Biết tốc độ dòng nước chảy là $4\\text{ km/h}$.',
      figureId: 'd3-p4-q2',
      subPrompts: [
        { key: 'a', text: 'Tính độ lớn vận tốc thực tế $\\vec{v} = \\vec{v}_{1} + \\vec{v}_{2}$ của ca nô (làm tròn kết quả đến hàng phần mười theo đơn vị km/h).' },
        { key: 'b', text: 'Hỏi sau $1,5$ giờ chuyển động, ca nô đi được quãng đường bao nhiêu ki-lô-mét (làm tròn kết quả đến hàng phần mười)?' },
      ],
      solutionSteps: [
        'a) Dựng $\\overrightarrow{AA_1} = \\vec{v}_{1}$, $\\overrightarrow{AB} = \\vec{v}_{2}$ ($\\widehat{A_1AB} = 120^\\circ$) và hình bình hành $AA_1CB \\Rightarrow \\vec{v} = \\overrightarrow{AC}$. Trong $\\Delta AA_1C$: $AA_1 = 10$, $A_1C = 4$, $\\widehat{AA_1C} = 60^\\circ$.',
        'Áp dụng định lí côsin: $v^{2} = 10^{2} + 4^{2} - 2\\cdot 10\\cdot 4\\cdot \\cos 60^\\circ = 76 \\Rightarrow v = 2\\sqrt{19} \\approx 8,7\\text{ (km/h)}$.',
        'b) Quãng đường ca nô đi được sau $1,5$ giờ: $s = 1,5 \\cdot 2\\sqrt{19} = 3\\sqrt{19} \\approx 13,1\\text{ (km)}$.',
      ],
      finalAnswer: 'a) $v \\approx 8,7\\text{ km/h}$; b) $s \\approx 13,1\\text{ km}$',
      rubric: [
        {
          id: 'd3-p4-q2-r1',
          description: 'Dựng đúng hình bình hành hợp vận tốc và xác định góc $60^\\circ$ trong tam giác.',
          points: 0.25,
        },
        {
          id: 'd3-p4-q2-r2',
          description: 'Áp dụng định lí côsin tính đúng $v = 2\\sqrt{19} \\approx 8,7\\text{ (km/h)}$.',
          points: 0.25,
        },
        {
          id: 'd3-p4-q2-r3',
          description: 'Tính đúng quãng đường $s = 1,5 \\cdot 2\\sqrt{19} = 3\\sqrt{19} \\approx 13,1\\text{ (km)}$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd3-p4-q3',
      number: 3,
      part: 4,
      points: 0.75,
      topic: 'Tọa độ Oxy & Bài toán cực trị hình học',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(1; 2)$ và $B(4; 4)$. Tìm tọa độ điểm $M$ thuộc trục hoành $Ox$ sao cho chu vi của tam giác $MAB$ đạt giá trị nhỏ nhất.',
      figureId: 'd3-p4-q3',
      solutionSteps: [
        'Chu vi $\\Delta MAB$ bằng $MA + MB + AB$ nhỏ nhất $\\Leftrightarrow MA + MB$ nhỏ nhất (vì $AB$ không đổi). Lấy $A\'(1; -2)$ đối xứng với $A(1; 2)$ qua $Ox$; vì $A, B$ cùng phía với $Ox$ và $M(x; 0) \\in Ox$ nên $MA = MA\'$.',
        'Ta có $MA + MB = MA\' + MB \\ge A\'B$. Dấu "=" xảy ra khi $M$ là giao điểm của $A\'B$ và $Ox$ ($\\overrightarrow{A\'M}$ cùng hướng $\\overrightarrow{A\'B}$).',
        'Với $\\overrightarrow{A\'M} = (x - 1; 2)$, $\\overrightarrow{A\'B} = (3; 6)$: $\\frac{x - 1}{3} = \\frac{2}{6} \\Leftrightarrow x = 2$. Vậy $M(2; 0)$.',
      ],
      finalAnswer: '$M(2; 0)$',
      rubric: [
        {
          id: 'd3-p4-q3-r1',
          description: 'Chỉ ra chu vi nhỏ nhất $\\Leftrightarrow MA + MB$ nhỏ nhất và lấy đúng điểm đối xứng $A\'(1; -2)$.',
          points: 0.25,
        },
        {
          id: 'd3-p4-q3-r2',
          description: 'Áp dụng bất đẳng thức $MA\' + MB \\ge A\'B$ để xác định vị trí $M = A\'B \\cap Ox$.',
          points: 0.25,
        },
        {
          id: 'd3-p4-q3-r3',
          description: 'Giải đúng $x = 2$ và kết luận $M(2; 0)$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd3-p4-q4',
      number: 4,
      part: 4,
      points: 0.75,
      topic: 'Tích vô hướng trong tam giác đều',
      prompt:
        'Cho tam giác đều $ABC$ cạnh $a$. Gọi $M$ là trung điểm của cạnh $BC$ và $N$ là điểm thuộc cạnh $AC$ sao cho $NC = 2NA$. Tính tích vô hướng $\\overrightarrow{AM} \\cdot \\overrightarrow{BN}$ theo $a$.',
      figureId: 'd3-p4-q4',
      solutionSteps: [
        'Phân tích vectơ theo $\\overrightarrow{AB}, \\overrightarrow{AC}$: $\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})$ và $\\overrightarrow{BN} = \\overrightarrow{AN} - \\overrightarrow{AB} = \\frac{1}{3}\\overrightarrow{AC} - \\overrightarrow{AB}$.',
        'Vì $\\Delta ABC$ đều cạnh $a$ nên $AB^{2} = AC^{2} = a^{2}$ và $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = a \\cdot a \\cdot \\cos 60^\\circ = \\frac{a^{2}}{2}$.',
        'Suy ra: $\\overrightarrow{AM} \\cdot \\overrightarrow{BN} = \\frac{1}{2}\\left(\\frac{1}{3}AC^{2} - AB^{2} - \\frac{2}{3}\\overrightarrow{AB} \\cdot \\overrightarrow{AC}\\right) = \\frac{1}{2}\\left(\\frac{a^{2}}{3} - a^{2} - \\frac{a^{2}}{3}\\right) = -\\frac{a^{2}}{2}$.',
      ],
      finalAnswer: '$-\\frac{a^{2}}{2}$',
      rubric: [
        {
          id: 'd3-p4-q4-r1',
          description: 'Phân tích đúng $\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})$ và $\\overrightarrow{BN} = \\frac{1}{3}\\overrightarrow{AC} - \\overrightarrow{AB}$.',
          points: 0.25,
        },
        {
          id: 'd3-p4-q4-r2',
          description: 'Tính được $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\frac{a^2}{2}$.',
          points: 0.25,
        },
        {
          id: 'd3-p4-q4-r3',
          description: 'Khai triển và tính đúng $\\overrightarrow{AM} \\cdot \\overrightarrow{BN} = -\\frac{a^2}{2}$.',
          points: 0.25,
        },
      ],
    },
  ],
};
