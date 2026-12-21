import type { ExamData } from '../types/exam';

export const EXAM_02: ExamData = {
  id: 'de-02',
  code: 'ĐỀ SỐ 02',
  title: 'Đề ôn tập Cuối Học kì I – Đề số 02',
  subtitle: 'Môn Toán – Lớp 10 • Đề chuẩn cấu trúc 4 phần',
  schoolYear: 'Năm học 2026 – 2027',
  durationMinutes: 90,
  totalPoints: 10,
  topics: ['Mệnh đề & Tập hợp', 'Định lí sin/côsin', 'Vectơ & Tọa độ Oxy', 'Thống kê'],
  part1: [
    {
      id: 'd2-p1-q1',
      number: 1,
      part: 1,
      points: 0.25,
      topic: 'Mệnh đề',
      prompt: 'Trong các câu sau, câu nào là một mệnh đề đúng?',
      options: [
        { label: 'A', content: '$\\pi$ là một số hữu tỉ.' },
        { label: 'B', content: 'Tổng hai cạnh của một tam giác nhỏ hơn cạnh thứ ba.' },
        { label: 'C', content: 'Phương trình $x^{2} + 1 = 0$ vô nghiệm trên tập số thực $\\mathbb{R}$.' },
        { label: 'D', content: 'Số $15$ là số nguyên tố.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Với mọi $x \\in \\mathbb{R}$, $x^2 + 1 \\ge 1 > 0$ nên phương trình $x^2 + 1 = 0$ vô nghiệm trên $\\mathbb{R}$. Câu A, B, D đều là mệnh đề sai.',
    },
    {
      id: 'd2-p1-q2',
      number: 2,
      part: 1,
      points: 0.25,
      topic: 'Tập hợp',
      prompt:
        'Cho tập hợp $X = \\{x \\in \\mathbb{Z} \\mid (x^{2} - 1)(2x - 3) = 0\\}$. Số phần tử của tập hợp $X$ là',
      options: [
        { label: 'A', content: '$1$.' },
        { label: 'B', content: '$2$.' },
        { label: 'C', content: '$3$.' },
        { label: 'D', content: '$0$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Phương trình $(x^2 - 1)(2x - 3) = 0$ có các nghiệm $x = 1$, $x = -1$, $x = \\frac{3}{2}$. Vì $x \\in \\mathbb{Z}$ nên $X = \\{-1; 1\\}$, có $2$ phần tử.',
    },
    {
      id: 'd2-p1-q3',
      number: 3,
      part: 1,
      points: 0.25,
      topic: 'Hệ thức lượng trong tam giác',
      prompt: 'Cho tam giác $ABC$ có $BC = a$, $AC = b$, $AB = c$. Mệnh đề nào sau đây đúng?',
      options: [
        { label: 'A', content: '$\\cos A = \\frac{b^{2} + c^{2} - a^{2}}{2bc}$.' },
        { label: 'B', content: '$\\cos A = \\frac{a^{2} + c^{2} - b^{2}}{2ac}$.' },
        { label: 'C', content: '$\\cos A = \\frac{b^{2} + c^{2} + a^{2}}{2bc}$.' },
        { label: 'D', content: '$\\cos A = \\frac{b^{2} + c^{2} - a^{2}}{bc}$.' },
      ],
      correctAnswer: 'A',
      explanation: 'Theo hệ quả định lí côsin: $\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$.',
    },
    {
      id: 'd2-p1-q4',
      number: 4,
      part: 1,
      points: 0.25,
      topic: 'Hệ thức lượng trong tam giác',
      prompt:
        'Cho tam giác $ABC$ có $\\widehat{B} = 45^\\circ$, $\\widehat{C} = 60^\\circ$ và cạnh $AB = 6\\sqrt{2}$. Độ dài cạnh $AC$ bằng',
      figureId: 'd2-p1-q4',
      options: [
        { label: 'A', content: '$4\\sqrt{3}$.' },
        { label: 'B', content: '$6\\sqrt{3}$.' },
        { label: 'C', content: '$3\\sqrt{6}$.' },
        { label: 'D', content: '$12$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Theo định lí sin: $\\frac{AC}{\\sin B} = \\frac{AB}{\\sin C} \\Rightarrow AC = \\frac{6\\sqrt{2} \\cdot \\sin 45^\\circ}{\\sin 60^\\circ} = \\frac{6\\sqrt{2} \\cdot \\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{3}}{2}} = \\frac{12}{\\sqrt{3}} = 4\\sqrt{3}$.',
    },
    {
      id: 'd2-p1-q5',
      number: 5,
      part: 1,
      points: 0.25,
      topic: 'Vectơ',
      prompt:
        'Cho hình bình hành $ABCD$. Có bao nhiêu vectơ khác vectơ-không cùng phương với vectơ $\\overrightarrow{AB}$ có điểm đầu và điểm cuối là các đỉnh của hình bình hành đã cho?',
      figureId: 'd2-p1-q5',
      options: [
        { label: 'A', content: '$2$.' },
        { label: 'B', content: '$3$.' },
        { label: 'C', content: '$4$.' },
        { label: 'D', content: '$6$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Các vectơ khác $\\vec{0}$ cùng phương với $\\overrightarrow{AB}$ (có điểm đầu và điểm cuối là đỉnh của $ABCD$) là: $\\overrightarrow{AB}, \\overrightarrow{BA}, \\overrightarrow{CD}, \\overrightarrow{DC}$. Có tất cả $4$ vectơ.',
    },
    {
      id: 'd2-p1-q6',
      number: 6,
      part: 1,
      points: 0.25,
      topic: 'Vectơ',
      prompt:
        'Cho tam giác $ABC$ có $I$ là trung điểm của cạnh $BC$ và $M$ là điểm tùy ý. Khẳng định nào sau đây đúng?',
      figureId: 'd2-p1-q6',
      options: [
        { label: 'A', content: '$\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$.' },
        { label: 'B', content: '$\\overrightarrow{MB} + \\overrightarrow{MC} = 2\\overrightarrow{MI}$.' },
        { label: 'C', content: '$\\overrightarrow{MB} - \\overrightarrow{MC} = 2\\overrightarrow{MI}$.' },
        { label: 'D', content: '$\\overrightarrow{IB} - \\overrightarrow{IC} = \\vec{0}$.' },
      ],
      correctAnswer: 'B',
      explanation: 'Theo quy tắc trung điểm với $I$ là trung điểm $BC$: $\\overrightarrow{MB} + \\overrightarrow{MC} = 2\\overrightarrow{MI}$.',
    },
    {
      id: 'd2-p1-q7',
      number: 7,
      part: 1,
      points: 0.25,
      topic: 'Tọa độ vectơ',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A(-2; 3)$ và $B(4; -1)$. Tọa độ của vectơ $\\overrightarrow{AB}$ là',
      options: [
        { label: 'A', content: '$(6; -4)$.' },
        { label: 'B', content: '$(-6; 4)$.' },
        { label: 'C', content: '$(2; 2)$.' },
        { label: 'D', content: '$(1; 1)$.' },
      ],
      correctAnswer: 'A',
      explanation: '$\\overrightarrow{AB} = (4 - (-2); -1 - 3) = (6; -4)$.',
    },
    {
      id: 'd2-p1-q8',
      number: 8,
      part: 1,
      points: 0.25,
      topic: 'Độ dài vectơ',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho vectơ $\\vec{v} = (-6; 8)$. Độ dài của vectơ $\\vec{v}$ bằng',
      options: [
        { label: 'A', content: '$10$.' },
        { label: 'B', content: '$14$.' },
        { label: 'C', content: '$2$.' },
        { label: 'D', content: '$100$.' },
      ],
      correctAnswer: 'A',
      explanation: '$|\\vec{v}| = \\sqrt{(-6)^2 + 8^2} = \\sqrt{36 + 64} = 10$.',
    },
    {
      id: 'd2-p1-q9',
      number: 9,
      part: 1,
      points: 0.25,
      topic: 'Tọa độ trọng tâm',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $M(2; -1)$, $N(0; 5)$ và $P(-5; 2)$. Tọa độ trọng tâm $G$ của tam giác $MNP$ là',
      options: [
        { label: 'A', content: '$G(-1; 2)$.' },
        { label: 'B', content: '$G(-3; 6)$.' },
        { label: 'C', content: '$G(1; -2)$.' },
        { label: 'D', content: '$G(-1; -2)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        '$x_G = \\frac{2 + 0 - 5}{3} = -1$, $y_G = \\frac{-1 + 5 + 2}{3} = 2$. Vậy $G(-1; 2)$.',
    },
    {
      id: 'd2-p1-q10',
      number: 10,
      part: 1,
      points: 0.25,
      topic: 'Tích vô hướng',
      prompt:
        'Cho tam giác $ABC$ vuông tại $A$ có $AB = 3$ và $BC = 5$. Giá trị của tích vô hướng $\\overrightarrow{BA} \\cdot \\overrightarrow{BC}$ bằng',
      figureId: 'd2-p1-q10',
      options: [
        { label: 'A', content: '$9$.' },
        { label: 'B', content: '$15$.' },
        { label: 'C', content: '$12$.' },
        { label: 'D', content: '$-9$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Trong tam giác vuông tại $A$: $\\cos \\widehat{ABC} = \\frac{AB}{BC} = \\frac{3}{5}$, nên $\\overrightarrow{BA} \\cdot \\overrightarrow{BC} = BA \\cdot BC \\cdot \\cos \\widehat{ABC} = 3 \\cdot 5 \\cdot \\frac{3}{5} = 9$.',
    },
    {
      id: 'd2-p1-q11',
      number: 11,
      part: 1,
      points: 0.25,
      topic: 'Sai số tương đối',
      prompt:
        'Kết quả đo chiều dài một cây cầu được ghi là $152\\text{ m} \\pm 0,2\\text{ m}$. Sai số tương đối của phép đo này không vượt quá',
      options: [
        { label: 'A', content: '$0,13\\%$.' },
        { label: 'B', content: '$0,2\\%$.' },
        { label: 'C', content: '$1,3\\%$.' },
        { label: 'D', content: '$0,013\\%$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Sai số tương đối $\\delta_a \\le \\frac{d}{|a|} = \\frac{0,2}{152} \\approx 0,001316 \\approx 0,13\\%$.',
    },
    {
      id: 'd2-p1-q12',
      number: 12,
      part: 1,
      points: 0.25,
      topic: 'Phương sai',
      prompt: 'Cho mẫu số liệu: $4; 6; 8; 10; 12$. Phương sai của mẫu số liệu trên bằng',
      options: [
        { label: 'A', content: '$8$.' },
        { label: 'B', content: '$2\\sqrt{2}$.' },
        { label: 'C', content: '$10$.' },
        { label: 'D', content: '$40$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Số trung bình $\\overline{x} = \\frac{4+6+8+10+12}{5} = 8$. Phương sai $s^2 = \\frac{(4-8)^2 + (6-8)^2 + (8-8)^2 + (10-8)^2 + (12-8)^2}{5} = \\frac{40}{5} = 8$.',
    },
  ],
  part2: [
    {
      id: 'd2-p2-q1',
      number: 1,
      part: 2,
      points: 1,
      topic: 'Tam giác trong mặt phẳng Oxy',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(2; 0)$, $B(0; 4)$, $C(-2; 0)$.',
      figureId: 'd2-p2-q1',
      items: [
        {
          key: 'a',
          statement:
            'Tọa độ của vectơ $\\overrightarrow{AB}$ là $(-2; 4)$ và tọa độ của vectơ $\\overrightarrow{AC}$ là $(-4; 0)$.',
          isTrue: true,
          explanation: '$\\overrightarrow{AB} = (0 - 2; 4 - 0) = (-2; 4)$; $\\overrightarrow{AC} = (-2 - 2; 0 - 0) = (-4; 0)$.',
        },
        {
          key: 'b',
          statement: 'Tam giác $ABC$ là tam giác cân tại đỉnh $B$.',
          isTrue: true,
          explanation:
            '$BA = \\sqrt{(-2)^2 + 4^2} = 2\\sqrt{5}$; $BC = \\sqrt{(-2)^2 + (-4)^2} = 2\\sqrt{5} \\Rightarrow BA = BC$, nên $\\Delta ABC$ cân tại $B$.',
        },
        {
          key: 'c',
          statement: 'Diện tích của tam giác $ABC$ bằng $8$.',
          isTrue: true,
          explanation:
            '$AC = 4$, đường cao $BO = 4$ (do $B \\in Oy$ và $A, C \\in Ox$) $\\Rightarrow S = \\frac{1}{2} \\cdot BO \\cdot AC = \\frac{1}{2} \\cdot 4 \\cdot 4 = 8$.',
        },
        {
          key: 'd',
          statement:
            'Gọi $D$ là chân đường phân giác trong kẻ từ đỉnh $B$ của tam giác $ABC$. Tọa độ điểm $D$ là $D(0; 0)$.',
          isTrue: true,
          explanation:
            'Vì $\\Delta ABC$ cân tại $B$ và $O(0; 0)$ là trung điểm $AC$ nên đường trung tuyến $BO$ đồng thời là đường phân giác góc $B \\Rightarrow D \\equiv O(0; 0)$.',
        },
      ],
    },
    {
      id: 'd2-p2-q2',
      number: 2,
      part: 2,
      points: 1,
      topic: 'Thống kê – Tứ phân vị & Giá trị bất thường',
      prompt:
        'Khảo sát cân nặng (đơn vị: gam) của $20$ quả trứng gà tại một trang trại chăn nuôi được kết quả như sau: $29; 36; 38; 39; 39; 40; 40; 40; 41; 41; 41; 41; 42; 42; 42; 43; 43; 44; 45; 48$.',
      items: [
        {
          key: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu trên là $19\\text{ g}$ và mốt của mẫu số liệu là $41\\text{ g}$.',
          isTrue: true,
          explanation:
            '$R = 48 - 29 = 19\\text{ (g)}$; giá trị $41$ xuất hiện $4$ lần (nhiều nhất) nên $M_o = 41\\text{ (g)}$.',
        },
        {
          key: 'b',
          statement: 'Tứ phân vị thứ nhất của mẫu số liệu là $Q_{1} = 39,5$; tứ phân vị thứ ba là $Q_{3} = 42,5$.',
          isTrue: true,
          explanation:
            'Nửa dưới ($10$ số đầu): $Q_1 = \\frac{39 + 40}{2} = 39,5$. Nửa trên ($10$ số cuối): $Q_3 = \\frac{42 + 43}{2} = 42,5$.',
        },
        {
          key: 'c',
          statement: 'Khoảng tứ phân vị của mẫu số liệu trên là $\\Delta_{Q} = 3$.',
          isTrue: true,
          explanation: '$\\Delta_Q = Q_3 - Q_1 = 42,5 - 39,5 = 3$.',
        },
        {
          key: 'd',
          statement: 'Trong mẫu số liệu trên có đúng hai giá trị bất thường là $29$ và $48$.',
          isTrue: true,
          explanation:
            'Ngưỡng dưới: $39,5 - 1,5 \\cdot 3 = 35$; ngưỡng trên: $42,5 + 1,5 \\cdot 3 = 47$. Có đúng hai giá trị ngoài $[35; 47]$ là $29$ và $48$.',
        },
      ],
    },
  ],
  part3: [
    {
      id: 'd2-p3-q1',
      number: 1,
      part: 3,
      points: 0.5,
      topic: 'Ứng dụng thực tế giải tam giác',
      prompt:
        'Trên ngọn đồi có một cái tháp truyền hình cao $90\\text{ m}$. Đỉnh tháp $B$ và chân tháp $C$ lần lượt nhìn điểm $A$ ở chân đồi dưới các góc tương ứng bằng $30^\\circ$ và $60^\\circ$ so với phương thẳng đứng. Tính chiều cao $h$ của ngọn đồi (đơn vị: mét).',
      figureId: 'd2-p3-q1',
      acceptedAnswers: ['45'],
      displayAnswer: '45',
      unit: 'm',
      explanation:
        'Gọi $H$ là hình chiếu của $C$ trên mặt phẳng ngang qua $A$. Khi đó $B, C, H$ thẳng hàng theo phương thẳng đứng.\nTrong $\\Delta ABC$ có $\\widehat{ABC} = 30^\\circ$ và $\\widehat{ACH} = 60^\\circ \\Rightarrow \\widehat{ACB} = 180^\\circ - 60^\\circ = 120^\\circ \\Rightarrow \\widehat{BAC} = 30^\\circ$.\nDo đó $\\Delta ABC$ cân tại $C \\Rightarrow AC = BC = 90\\text{ m}$.\nChiều cao ngọn đồi $h = CH = AC \\cdot \\cos 60^\\circ = 90 \\cdot 0,5 = 45\\text{ (m)}$.',
    },
    {
      id: 'd2-p3-q2',
      number: 2,
      part: 3,
      points: 0.5,
      topic: 'Phân tích vectơ',
      prompt:
        'Cho tam giác $ABC$, điểm $I$ thỏa mãn: $5\\overrightarrow{MA} = 2\\overrightarrow{MB}$ thì $\\overrightarrow{IA} = m\\cdot\\overrightarrow{IM} + n\\cdot\\overrightarrow{IB}$. Tính $m\\cdot n$ (làm tròn kết quả đến hàng phần trăm).',
      figureId: 'd2-p3-q2',
      acceptedAnswers: ['0,24', '0.24', '6/25'],
      displayAnswer: '0,24',
      explanation:
        'Từ $5\\overrightarrow{MA} = 2\\overrightarrow{MB}$, chèn điểm $I$ vào hai vế:\n$$5(\\overrightarrow{IA} - \\overrightarrow{IM}) = 2(\\overrightarrow{IB} - \\overrightarrow{IM}) \\Leftrightarrow 5\\overrightarrow{IA} = 3\\overrightarrow{IM} + 2\\overrightarrow{IB} \\Leftrightarrow \\overrightarrow{IA} = \\frac{3}{5}\\overrightarrow{IM} + \\frac{2}{5}\\overrightarrow{IB}.$$\nSuy ra $m = \\frac{3}{5} = 0,6$ và $n = \\frac{2}{5} = 0,4 \\Rightarrow m \\cdot n = \\frac{6}{25} = 0,24$.\n(Lưu ý: File hướng dẫn chấm gốc ghi nhầm đáp số 3,6 của bài toán khác; đáp số đúng theo đúng đề bài là 0,24.)',
    },
    {
      id: 'd2-p3-q3',
      number: 3,
      part: 3,
      points: 0.5,
      topic: 'Tích vô hướng – Công cơ học',
      prompt:
        'Một vật chịu tác dụng của một lực không đổi $\\vec{F}$ có độ lớn $60\\text{ N}$ chuyển động thẳng trên mặt phẳng ngang một đoạn đường $s = 50\\text{ m}$. Biết góc tạo bởi vectơ lực $\\vec{F}$ và vectơ độ dịch chuyển $\\vec{s}$ bằng $45^\\circ$. Tính công sinh ra bởi lực $\\vec{F}$ (đơn vị: Jun, làm tròn kết quả đến hàng đơn vị).',
      figureId: 'd2-p3-q3',
      acceptedAnswers: ['2121'],
      displayAnswer: '2121',
      unit: 'J',
      explanation:
        'Công sinh bởi lực $\\vec{F}$ là:\n$$A = F \\cdot s \\cdot \\cos 45^\\circ = 60 \\cdot 50 \\cdot \\frac{\\sqrt{2}}{2} = 1500\\sqrt{2} \\approx 2121\\text{ (J)}.$$',
    },
    {
      id: 'd2-p3-q4',
      number: 4,
      part: 3,
      points: 0.5,
      topic: 'Số trung bình cộng',
      prompt:
        'Bảng sau đây thống kê số lượng đơn hàng giao được mỗi ngày của một nhân viên giao hàng trong $25$ ngày làm việc:',
      table: {
        headers: ['Số đơn hàng', '35', '40', '45', '50', '55'],
        rows: [['Số ngày', '3', '5', '8', '6', '3']],
      },
      acceptedAnswers: ['45,2', '45.2', '1130/25', '226/5'],
      displayAnswer: '45,2',
      unit: 'đơn hàng',
      explanation:
        'Số đơn hàng trung bình mỗi ngày:\n$$\\overline{x} = \\frac{35 \\cdot 3 + 40 \\cdot 5 + 45 \\cdot 8 + 50 \\cdot 6 + 55 \\cdot 3}{25} = \\frac{1130}{25} = 45,2\\text{ (đơn hàng)}.$$',
    },
  ],
  part4: [
    {
      id: 'd2-p4-q1',
      number: 1,
      part: 4,
      points: 0.75,
      topic: 'Tổng hiệu vectơ trong hình bình hành',
      prompt:
        'Cho hình bình hành $ABCD$ có tâm $O$. Tính: $\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} + \\overrightarrow{OC} - 4\\overrightarrow{AO} - \\overrightarrow{OD}$.',
      figureId: 'd2-p4-q1',
      solutionSteps: [
        'Theo quy tắc hình bình hành: $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$, nên $\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 2\\overrightarrow{AC}$.',
        'Vì $O$ là trung điểm $AC$ nên $4\\overrightarrow{AO} = 2\\overrightarrow{AC}$. Do đó $2\\overrightarrow{AC} - 4\\overrightarrow{AO} = \\vec{0}$.',
        'Còn lại $\\overrightarrow{OC} - \\overrightarrow{OD} = \\overrightarrow{DC}$.',
      ],
      finalAnswer: '$\\overrightarrow{DC}$',
      rubric: [
        {
          id: 'd2-p4-q1-r1',
          description: 'Biến đổi được $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$ và $4\\overrightarrow{AO} = 2\\overrightarrow{AC}$.',
          points: 0.25,
        },
        {
          id: 'd2-p4-q1-r2',
          description: 'Rút gọn biểu thức còn lại $\\overrightarrow{OC} - \\overrightarrow{OD}$.',
          points: 0.25,
        },
        {
          id: 'd2-p4-q1-r3',
          description: 'Kết luận kết quả bằng $\\overrightarrow{DC}$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd2-p4-q2',
      number: 2,
      part: 4,
      points: 0.75,
      topic: 'Cân bằng lực – Vectơ',
      prompt:
        'Một ô tô đứng yên trên mặt đường nằm ngang dưới tác dụng của ba lực $\\vec{F}_{1}, \\vec{F}_{2}, \\vec{F}_{3}$ nằm trong cùng một mặt phẳng tại điểm $O$. Biết cường độ của hai lực $\\vec{F}_{1}$ và $\\vec{F}_{2}$ đều bằng $25\\text{ N}$ và góc tạo bởi hai vectơ lực $\\vec{F}_{1}, \\vec{F}_{2}$ bằng $60^\\circ$. Tính cường độ của lực $\\vec{F}_{3}$ (làm tròn kết quả đến hàng phần mười theo đơn vị Niutơn).',
      figureId: 'd2-p4-q2',
      solutionSteps: [
        'Vì ô tô đứng yên nên $\\vec{F}_{1} + \\vec{F}_{2} + \\vec{F}_{3} = \\vec{0} \\Rightarrow \\vec{F}_{3} = -(\\vec{F}_{1} + \\vec{F}_{2}) \\Rightarrow |\\vec{F}_{3}| = |\\vec{F}_{1} + \\vec{F}_{2}|$.',
        'Ta có: $|\\vec{F}_{1} + \\vec{F}_{2}|^{2} = |\\vec{F}_{1}|^{2} + |\\vec{F}_{2}|^{2} + 2|\\vec{F}_{1}||\\vec{F}_{2}|\\cos 60^\\circ = 25^{2} + 25^{2} + 2 \\cdot 25 \\cdot 25 \\cdot \\frac{1}{2} = 1875$.',
        'Vậy cường độ lực $\\vec{F}_{3}$ là: $|\\vec{F}_{3}| = \\sqrt{1875} = 25\\sqrt{3} \\approx 43,3\\text{ (N)}$.',
      ],
      finalAnswer: '$25\\sqrt{3}\\text{ N} \\approx 43,3\\text{ N}$',
      rubric: [
        {
          id: 'd2-p4-q2-r1',
          description: 'Lập luận cân bằng lực: $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0} \\Rightarrow |\\vec{F}_3| = |\\vec{F}_1 + \\vec{F}_2|$.',
          points: 0.25,
        },
        {
          id: 'd2-p4-q2-r2',
          description: 'Tính được $|\\vec{F}_1 + \\vec{F}_2|^2 = 1875$.',
          points: 0.25,
        },
        {
          id: 'd2-p4-q2-r3',
          description: 'Kết luận đúng $|\\vec{F}_3| = 25\\sqrt{3} \\approx 43,3\\text{ (N)}$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd2-p4-q3',
      number: 3,
      part: 4,
      points: 0.75,
      topic: 'Tọa độ Oxy & Cực trị độ dài vectơ',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(2; 1)$, $B(-1; -2)$ và $C(3; -2)$. Tìm tọa độ điểm $M$ thuộc trục hoành $Ox$ sao cho $|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}|$ đạt giá trị nhỏ nhất.',
      figureId: 'd2-p4-q3',
      solutionSteps: [
        'Gọi $G$ là trọng tâm $\\Delta ABC \\Rightarrow x_{G} = \\frac{2 - 1 + 3}{3} = \\frac{4}{3}$; $y_{G} = \\frac{1 - 2 - 2}{3} = -1 \\Rightarrow G\\left(\\frac{4}{3}; -1\\right)$.',
        'Với mọi điểm $M$ ta có: $|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}| = |3\\overrightarrow{MG}| = 3MG$.',
        'Biểu thức đạt giá trị nhỏ nhất $\\Leftrightarrow MG$ nhỏ nhất $\\Leftrightarrow M$ là hình chiếu vuông góc của $G$ lên $Ox \\Rightarrow M\\left(\\frac{4}{3}; 0\\right)$.',
      ],
      finalAnswer: '$M\\left(\\frac{4}{3}; 0\\right)$',
      rubric: [
        {
          id: 'd2-p4-q3-r1',
          description: 'Tìm đúng trọng tâm $G\\left(\\frac{4}{3}; -1\\right)$.',
          points: 0.25,
        },
        {
          id: 'd2-p4-q3-r2',
          description: 'Biến đổi được $|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}| = 3MG$.',
          points: 0.25,
        },
        {
          id: 'd2-p4-q3-r3',
          description: 'Lập luận hình chiếu vuông góc lên $Ox$ và kết luận $M\\left(\\frac{4}{3}; 0\\right)$.',
          points: 0.25,
        },
      ],
    },
    {
      id: 'd2-p4-q4',
      number: 4,
      part: 4,
      points: 0.75,
      topic: 'Tích vô hướng',
      prompt:
        'Cho tam giác $ABC$ vuông tại $A$ có $AB = a$, $AC = 2a$ và $AM$ là đường trung tuyến ($M \\in BC$). Tính tích vô hướng $\\overrightarrow{AM} \\cdot \\overrightarrow{BC}$ theo $a$.',
      figureId: 'd2-p4-q4',
      solutionSteps: [
        'Vì $M$ là trung điểm $BC$ nên $\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})$.',
        'Theo quy tắc hiệu, ta có: $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$.',
        'Suy ra: $\\overrightarrow{AM} \\cdot \\overrightarrow{BC} = \\frac{1}{2}(\\overrightarrow{AC} + \\overrightarrow{AB}) \\cdot (\\overrightarrow{AC} - \\overrightarrow{AB}) = \\frac{1}{2}(AC^{2} - AB^{2}) = \\frac{1}{2}(4a^{2} - a^{2}) = \\frac{3}{2}a^{2}$.',
      ],
      finalAnswer: '$\\frac{3}{2}a^{2}$',
      rubric: [
        {
          id: 'd2-p4-q4-r1',
          description: 'Biểu diễn $\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})$.',
          points: 0.25,
        },
        {
          id: 'd2-p4-q4-r2',
          description: 'Biểu diễn $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$.',
          points: 0.25,
        },
        {
          id: 'd2-p4-q4-r3',
          description: 'Tính đúng tích vô hướng bằng $\\frac{3}{2}a^2$.',
          points: 0.25,
        },
      ],
    },
  ],
};
