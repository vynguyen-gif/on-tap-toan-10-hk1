import type { FigureSpec } from '../types/figure';

export const FIGURES: Record<string, FigureSpec> = {
  // ==================== ĐỀ SỐ 01 ====================
  'd1-p1-q4': {
    id: 'd1-p1-q4',
    title: 'Hình minh họa Câu 4 (Đề 01)',
    bounds: { minX: -4.2, maxX: 11.2, minY: -1.4, maxY: 6.4 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'B', label: '6', labelOffset: [-10, -4] },
      { from: 'B', to: 'C', label: '10', labelOffset: [0, 14] },
      { from: 'A', to: 'C', label: '14', labelOffset: [10, -6] },
    ],
    angleArcs: [
      {
        vertex: 'B',
        p1: 'C',
        p2: 'A',
        radius: 20,
        label: 'B = ?',
        labelRadiusOffset: 16,
      },
    ],
    points: [
      { id: 'A', x: -3, y: 5.196, label: 'A', labelOffset: [-10, -6] },
      { id: 'B', x: 0, y: 0, label: 'B', labelOffset: [-12, 13] },
      { id: 'C', x: 10, y: 0, label: 'C', labelOffset: [9, 13] },
    ],
  },

  'd1-p1-q6': {
    id: 'd1-p1-q6',
    title: 'Hình bình hành ABCD tâm O',
    bounds: { minX: -0.8, maxX: 7.5, minY: -0.8, maxY: 3.8 },
    polygons: [{ points: ['A', 'B', 'C', 'D'] }],
    segments: [
      { from: 'A', to: 'C', dashed: true, color: '#64748b' },
      { from: 'B', to: 'D', dashed: true, color: '#64748b' },
    ],
    points: [
      { id: 'A', x: 1.5, y: 3, label: 'A', labelOffset: [-12, -5] },
      { id: 'B', x: 6.5, y: 3, label: 'B', labelOffset: [8, -5] },
      { id: 'C', x: 5, y: 0, label: 'C', labelOffset: [8, 13] },
      { id: 'D', x: 0, y: 0, label: 'D', labelOffset: [-13, 13] },
      { id: 'O', x: 3.25, y: 1.5, label: 'O', labelOffset: [0, -10], color: '#4f46e5' },
    ],
  },

  'd1-p1-q8': {
    id: 'd1-p1-q8',
    title: 'Đoạn thẳng EF trong mặt phẳng Oxy',
    bounds: { minX: -4, maxX: 3, minY: -5, maxY: 3 },
    grid: { showGrid: true, showAxes: true, step: 1 },
    segments: [
      { from: 'E', to: 'F', color: '#4f46e5', width: 2 },
      { from: 'E', to: 'K', ticks: 1, color: 'transparent' },
      { from: 'K', to: 'F', ticks: 1, color: 'transparent' },
    ],
    points: [
      { id: 'E', x: -3, y: 2, label: 'E(-3; 2)', labelOffset: [8, -7] },
      { id: 'F', x: 1, y: -4, label: 'F(1; -4)', labelOffset: [8, 4] },
      { id: 'K', x: -1, y: -1, label: 'K?', labelOffset: [-22, -4], color: '#d97706', showIn: 'question' },
      { id: 'Ksol', x: -1, y: -1, label: 'K(-1; -1)', labelOffset: [10, -4], color: '#dc2626', showIn: 'solution' },
    ],
  },

  'd1-p2-q1': {
    id: 'd1-p2-q1',
    title: 'Tam giác ABC trong mặt phẳng Oxy',
    bounds: { minX: -2, maxX: 4, minY: 0, maxY: 8 },
    grid: { showGrid: true, showAxes: true, step: 1 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'B', to: 'M', dashed: true, color: '#dc2626', showIn: 'solution' },
      { from: 'C', to: 'M', dashed: true, color: '#dc2626', showIn: 'solution' },
    ],
    vectors: [
      { from: 'A', to: 'B', color: '#4f46e5', showIn: 'solution' },
      { from: 'A', to: 'C', color: '#059669', showIn: 'solution' },
    ],
    points: [
      { id: 'A', x: 1, y: 1, label: 'A(1; 1)', labelOffset: [8, 12] },
      { id: 'B', x: 3, y: 5, label: 'B(3; 5)', labelOffset: [8, -4] },
      { id: 'C', x: -1, y: 3, label: 'C(-1; 3)', labelOffset: [-52, -4] },
      { id: 'G', x: 1, y: 3, label: 'G(1; 3)', labelOffset: [8, -6], color: '#059669', showIn: 'solution' },
      { id: 'M', x: 1, y: 7, label: 'M(1; 7)', labelOffset: [8, -4], color: '#dc2626', showIn: 'solution' },
    ],
  },

  'd1-p3-q1': {
    id: 'd1-p3-q1',
    title: 'Hai tàu rời bến A tạo góc 120°',
    bounds: { minX: -6.2, maxX: 9.2, minY: -1.5, maxY: 9.8 },
    polygons: [{ points: ['A', 'T1', 'T2'], fill: 'rgba(2, 132, 199, 0.06)', stroke: 'transparent' }],
    segments: [
      { from: 'T1', to: 'T2', dashed: true, color: '#dc2626', label: '60 hải lí', labelOffset: [-4, -10] },
    ],
    vectors: [
      { from: 'A', to: 'T1', color: '#0284c7', label: '8t (8 hl/h)', labelOffset: [10, 16] },
      { from: 'A', to: 'T2', color: '#4f46e5', label: '10t (10 hl/h)', labelOffset: [-34, 4] },
    ],
    angleArcs: [
      { vertex: 'A', p1: 'T1', p2: 'T2', radius: 22, label: '120°', labelRadiusOffset: 15 },
    ],
    points: [
      { id: 'A', x: 0, y: 0, label: 'Bến A', labelOffset: [-16, 15] },
      { id: 'T1', x: 8, y: 0, label: 'Tàu 1', labelOffset: [8, 12], color: '#0284c7' },
      { id: 'T2', x: -5, y: 8.66, label: 'Tàu 2', labelOffset: [-36, -6], color: '#4f46e5' },
    ],
  },

  'd1-p3-q2': {
    id: 'd1-p3-q2',
    title: 'Tam giác ABC với trung điểm M, N',
    bounds: { minX: -0.8, maxX: 6.8, minY: -0.9, maxY: 4.9 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'M', ticks: 1, color: 'transparent' },
      { from: 'M', to: 'B', ticks: 1, color: 'transparent' },
      { from: 'A', to: 'N', ticks: 2, color: 'transparent' },
      { from: 'N', to: 'C', ticks: 2, color: 'transparent' },
      { from: 'M', to: 'N', dashed: true, color: '#64748b', showIn: 'solution' },
    ],
    vectors: [
      { from: 'C', to: 'M', color: '#4f46e5', label: 'CM', labelOffset: [-10, -8] },
      { from: 'B', to: 'N', color: '#059669', label: 'BN', labelOffset: [12, -6] },
    ],
    points: [
      { id: 'A', x: 2.2, y: 4.2, label: 'A', labelOffset: [0, -10] },
      { id: 'B', x: 0, y: 0, label: 'B', labelOffset: [-14, 12] },
      { id: 'C', x: 6, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'M', x: 1.1, y: 2.1, label: 'M', labelOffset: [-16, -2] },
      { id: 'N', x: 4.1, y: 2.1, label: 'N', labelOffset: [9, -2] },
    ],
  },

  'd1-p3-q3': {
    id: 'd1-p3-q3',
    title: 'Lực kéo F hợp với phương ngang góc 30°',
    bounds: { minX: -1, maxX: 9, minY: -1, maxY: 4.4 },
    groundHatches: [{ x1: -0.5, y1: 0, x2: 8.5, y2: 0, side: 'below' }],
    boxes: [{ cx: 1.6, cy: 0.75, w: 1.8, h: 1.5, label: 'Hàng' }],
    segments: [
      { from: 'P0', to: 'Ph', dashed: true, color: '#64748b' },
    ],
    vectors: [
      { from: 'P0', to: 'Pf', color: '#dc2626', label: 'F = 120 N', labelOffset: [-10, -10] },
      { from: 'S0', to: 'S1', color: '#059669', label: 's = 25 m', labelOffset: [0, 14], width: 2 },
    ],
    angleArcs: [
      { vertex: 'P0', p1: 'Ph', p2: 'Pf', radius: 28, label: '30°', labelRadiusOffset: 14 },
    ],
    points: [
      { id: 'P0', x: 2.5, y: 0.9, dot: true, color: '#dc2626' },
      { id: 'Ph', x: 6.2, y: 0.9, dot: false },
      { id: 'Pf', x: 5.8, y: 2.805, dot: false },
      { id: 'S0', x: 1.6, y: -0.5, dot: false },
      { id: 'S1', x: 7.5, y: -0.5, dot: false },
    ],
  },

  'd1-p4-q1': {
    id: 'd1-p4-q1',
    title: 'Ngũ giác ABCDE',
    bounds: { minX: -0.8, maxX: 6.8, minY: -0.8, maxY: 5.2 },
    polygons: [{ points: ['A', 'B', 'C', 'D', 'E'] }],
    vectors: [
      { from: 'A', to: 'E', color: '#dc2626', label: 'AE', labelOffset: [-14, 0], showIn: 'solution' },
    ],
    segments: [
      { from: 'A', to: 'C', dashed: true, color: '#64748b', showIn: 'solution' },
      { from: 'A', to: 'D', dashed: true, color: '#64748b', showIn: 'solution' },
    ],
    points: [
      { id: 'A', x: 3, y: 4.5, label: 'A', labelOffset: [0, -10] },
      { id: 'B', x: 5.8, y: 2.6, label: 'B', labelOffset: [8, -2] },
      { id: 'C', x: 4.8, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'D', x: 1.2, y: 0, label: 'D', labelOffset: [-14, 12] },
      { id: 'E', x: 0.2, y: 2.6, label: 'E', labelOffset: [-15, -2] },
    ],
  },

  'd1-p4-q2': {
    id: 'd1-p4-q2',
    title: 'Tổng hợp hai lực F₁ và F₂ tại O',
    bounds: { minX: -0.8, maxX: 8.8, minY: -0.8, maxY: 5.5 },
    segments: [
      { from: 'F1end', to: 'Fsum', dashed: true, color: '#64748b', showIn: 'solution' },
      { from: 'F2end', to: 'Fsum', dashed: true, color: '#64748b', showIn: 'solution' },
    ],
    vectors: [
      { from: 'O', to: 'F2end', color: '#0284c7', label: 'F₂ = 100 N', labelOffset: [0, 15] },
      { from: 'O', to: 'F1end', color: '#059669', label: 'F₁ = 60 N', labelOffset: [-26, -6] },
      { from: 'O', to: 'Fsum', color: '#dc2626', label: 'F = F₁ + F₂', labelOffset: [16, -8], showIn: 'solution' },
    ],
    angleArcs: [
      { vertex: 'O', p1: 'F2end', p2: 'F1end', radius: 24, label: '60°', labelRadiusOffset: 14 },
    ],
    points: [
      { id: 'O', x: 0, y: 0, label: 'O', labelOffset: [-13, 12] },
      { id: 'F2end', x: 5.0, y: 0, dot: false },
      { id: 'F1end', x: 1.5, y: 2.598, dot: false },
      { id: 'Fsum', x: 6.5, y: 2.598, label: '', dot: false, showIn: 'solution' },
    ],
  },

  'd1-p4-q3': {
    id: 'd1-p4-q3',
    title: 'Tam giác ABE vuông tại A với E ∈ Ox',
    bounds: { minX: -4, maxX: 5, minY: -1, maxY: 5 },
    grid: { showGrid: true, showAxes: true, step: 1 },
    segments: [
      { from: 'A', to: 'B', color: '#1e293b', width: 2 },
      { from: 'A', to: 'E', color: '#4f46e5', width: 2 },
      { from: 'B', to: 'E', dashed: true, color: '#64748b' },
    ],
    rightAngles: [
      { vertex: 'A', p1: 'B', p2: 'E', color: '#dc2626' },
    ],
    points: [
      { id: 'A', x: 1, y: 4, label: 'A(1; 4)', labelOffset: [7, -8] },
      { id: 'B', x: 4, y: 1, label: 'B(4; 1)', labelOffset: [7, -6] },
      { id: 'E', x: -3, y: 0, label: 'E(x; 0)', labelOffset: [-18, 16], color: '#4f46e5', showIn: 'question' },
      { id: 'Esol', x: -3, y: 0, label: 'E(-3; 0)', labelOffset: [-20, -10], color: '#dc2626', showIn: 'solution' },
    ],
  },

  'd1-p4-q4': {
    id: 'd1-p4-q4',
    title: 'Hình thang vuông ABCD (vuông tại A, D)',
    bounds: { minX: -1, maxX: 7, minY: -0.9, maxY: 4.9 },
    polygons: [{ points: ['A', 'B', 'C', 'D'] }],
    segments: [
      { from: 'A', to: 'B', label: '3', labelOffset: [0, -7] },
      { from: 'D', to: 'C', label: '6', labelOffset: [0, 14] },
      { from: 'A', to: 'M', ticks: 1, label: '2', labelOffset: [-11, 3] },
      { from: 'M', to: 'D', ticks: 1, label: '2', labelOffset: [-11, 3] },
    ],
    vectors: [
      { from: 'M', to: 'B', color: '#4f46e5', label: 'MB', labelOffset: [-8, -9] },
      { from: 'M', to: 'C', color: '#dc2626', label: 'MC', labelOffset: [10, -8] },
    ],
    rightAngles: [
      { vertex: 'A', p1: 'B', p2: 'D' },
      { vertex: 'D', p1: 'A', p2: 'C' },
    ],
    points: [
      { id: 'A', x: 0, y: 4, label: 'A', labelOffset: [-12, -5] },
      { id: 'B', x: 3, y: 4, label: 'B', labelOffset: [7, -5] },
      { id: 'C', x: 6, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'D', x: 0, y: 0, label: 'D', labelOffset: [-13, 12] },
      { id: 'M', x: 0, y: 2, label: 'M', labelOffset: [-15, 4], color: '#4f46e5' },
    ],
  },

  // ==================== ĐỀ SỐ 02 ====================
  'd2-p1-q4': {
    id: 'd2-p1-q4',
    title: 'Tam giác ABC có B = 45°, C = 60°, AB = 6√2',
    bounds: { minX: -1, maxX: 10.6, minY: -1, maxY: 6.9 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'B', label: '6√2', labelOffset: [-14, -6] },
      { from: 'A', to: 'C', label: '?', labelOffset: [10, -6], color: '#dc2626' },
    ],
    angleArcs: [
      { vertex: 'B', p1: 'C', p2: 'A', radius: 22, label: '45°', labelRadiusOffset: 15 },
      { vertex: 'C', p1: 'A', p2: 'B', radius: 20, label: '60°', labelRadiusOffset: 15 },
    ],
    points: [
      { id: 'A', x: 6, y: 6, label: 'A', labelOffset: [0, -10] },
      { id: 'B', x: 0, y: 0, label: 'B', labelOffset: [-13, 12] },
      { id: 'C', x: 9.464, y: 0, label: 'C', labelOffset: [8, 12] },
    ],
  },

  'd2-p1-q5': {
    id: 'd2-p1-q5',
    title: 'Hình bình hành ABCD và vectơ AB',
    bounds: { minX: -0.8, maxX: 7.4, minY: -0.8, maxY: 3.8 },
    polygons: [{ points: ['A', 'B', 'C', 'D'] }],
    vectors: [
      { from: 'A', to: 'B', color: '#4f46e5', width: 2.5 },
    ],
    points: [
      { id: 'A', x: 1.5, y: 3, label: 'A', labelOffset: [-12, -5] },
      { id: 'B', x: 6.5, y: 3, label: 'B', labelOffset: [8, -5] },
      { id: 'C', x: 5, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'D', x: 0, y: 0, label: 'D', labelOffset: [-13, 12] },
    ],
  },

  'd2-p1-q6': {
    id: 'd2-p1-q6',
    title: 'Tam giác ABC, trung điểm I và điểm M tùy ý',
    bounds: { minX: -0.8, maxX: 6.8, minY: -1.4, maxY: 4.8 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'B', to: 'I', ticks: 1, color: 'transparent' },
      { from: 'I', to: 'C', ticks: 1, color: 'transparent' },
      { from: 'A', to: 'I', dashed: true, color: '#64748b' },
    ],
    vectors: [
      { from: 'M', to: 'B', color: '#0284c7', dashed: true },
      { from: 'M', to: 'C', color: '#0284c7', dashed: true },
      { from: 'M', to: 'I', color: '#dc2626' },
    ],
    points: [
      { id: 'A', x: 2.4, y: 4.1, label: 'A', labelOffset: [0, -10] },
      { id: 'B', x: 0, y: 0, label: 'B', labelOffset: [-14, 12] },
      { id: 'C', x: 6, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'I', x: 3, y: 0, label: 'I', labelOffset: [0, 14] },
      { id: 'M', x: 5.5, y: 3.3, label: 'M', labelOffset: [8, -4], color: '#dc2626' },
    ],
  },

  'd2-p1-q10': {
    id: 'd2-p1-q10',
    title: 'Tam giác ABC vuông tại A (AB = 3, BC = 5)',
    bounds: { minX: -0.8, maxX: 4.8, minY: -0.8, maxY: 3.8 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'B', label: '3', labelOffset: [-10, 4] },
      { from: 'B', to: 'C', label: '5', labelOffset: [10, -6] },
    ],
    vectors: [
      { from: 'B', to: 'A', color: '#4f46e5' },
      { from: 'B', to: 'C', color: '#059669' },
    ],
    rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C' }],
    points: [
      { id: 'A', x: 0, y: 0, label: 'A', labelOffset: [-13, 12] },
      { id: 'B', x: 0, y: 3, label: 'B', labelOffset: [-13, -5] },
      { id: 'C', x: 4, y: 0, label: 'C', labelOffset: [8, 12] },
    ],
  },

  'd2-p2-q1': {
    id: 'd2-p2-q1',
    title: 'Tam giác ABC cân tại B trên Oxy',
    bounds: { minX: -3, maxX: 3, minY: -1, maxY: 5 },
    grid: { showGrid: true, showAxes: true, step: 1 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'B', to: 'D', dashed: true, color: '#dc2626', showIn: 'solution' },
    ],
    points: [
      { id: 'A', x: 2, y: 0, label: 'A(2; 0)', labelOffset: [6, -8] },
      { id: 'B', x: 0, y: 4, label: 'B(0; 4)', labelOffset: [9, -4] },
      { id: 'C', x: -2, y: 0, label: 'C(-2; 0)', labelOffset: [-48, -8] },
      { id: 'D', x: 0, y: 0, label: 'D(0; 0)', labelOffset: [8, 14], color: '#dc2626', showIn: 'solution' },
    ],
  },

  'd2-p3-q1': {
    id: 'd2-p3-q1',
    title: 'Tháp truyền hình BC = 90 m trên ngọn đồi',
    bounds: { minX: -12, maxX: 105, minY: -15, maxY: 148 },
    groundHatches: [{ x1: -8, y1: 0, x2: 100, y2: 0, side: 'below' }],
    polygons: [{ points: ['A', 'H', 'C'], fill: 'rgba(16, 185, 129, 0.14)', stroke: '#059669', strokeWidth: 1.5 }],
    segments: [
      { from: 'C', to: 'B', color: '#dc2626', width: 3, label: '90 m', labelOffset: [20, 0] },
      { from: 'C', to: 'H', dashed: true, color: '#64748b', label: 'h = ?', labelOffset: [18, 4] },
      { from: 'A', to: 'B', dashed: true, color: '#4f46e5' },
      { from: 'A', to: 'C', color: '#0f172a' },
    ],
    rightAngles: [{ vertex: 'H', p1: 'A', p2: 'C' }],
    angleArcs: [
      { vertex: 'B', p1: 'A', p2: 'C', radius: 28, label: '30°', labelRadiusOffset: 16 },
      { vertex: 'C', p1: 'A', p2: 'H', radius: 22, label: '60°', labelRadiusOffset: 15 },
    ],
    points: [
      { id: 'A', x: 0, y: 0, label: 'A (chân đồi)', labelOffset: [-5, 16] },
      { id: 'H', x: 77.94, y: 0, label: 'H', labelOffset: [7, 13] },
      { id: 'C', x: 77.94, y: 45, label: 'C (chân tháp)', labelOffset: [9, 3] },
      { id: 'B', x: 77.94, y: 135, label: 'B (đỉnh tháp)', labelOffset: [9, -4], color: '#dc2626' },
    ],
  },

  'd2-p3-q2': {
    id: 'd2-p3-q2',
    title: 'Vị trí điểm M thỏa 5MA = 2MB (cùng hướng)',
    bounds: { minX: -1.5, maxX: 8, minY: -0.9, maxY: 4.8 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'M', to: 'A', color: '#4f46e5', width: 2 },
    ],
    vectors: [
      { from: 'I', to: 'A', color: '#dc2626', showIn: 'solution' },
      { from: 'I', to: 'M', color: '#0284c7', showIn: 'solution' },
      { from: 'I', to: 'B', color: '#059669', showIn: 'solution' },
    ],
    points: [
      { id: 'M', x: -0.5, y: 0, label: 'M', labelOffset: [-12, 13], color: '#4f46e5' },
      { id: 'A', x: 2.5, y: 0, label: 'A', labelOffset: [-5, 14] },
      { id: 'B', x: 7, y: 0, label: 'B', labelOffset: [7, 14] },
      { id: 'C', x: 4.5, y: 4, label: 'C', labelOffset: [0, -10] },
      { id: 'I', x: 4.8, y: 1.9, label: 'I', labelOffset: [8, -4], color: '#dc2626', showIn: 'solution' },
    ],
  },

  'd2-p3-q3': {
    id: 'd2-p3-q3',
    title: 'Lực kéo F = 60 N hợp phương ngang góc 45°',
    bounds: { minX: -1, maxX: 9, minY: -1, maxY: 4.6 },
    groundHatches: [{ x1: -0.5, y1: 0, x2: 8.5, y2: 0, side: 'below' }],
    boxes: [{ cx: 1.6, cy: 0.75, w: 1.8, h: 1.5, label: 'Vật' }],
    segments: [{ from: 'P0', to: 'Ph', dashed: true, color: '#64748b' }],
    vectors: [
      { from: 'P0', to: 'Pf', color: '#dc2626', label: 'F = 60 N', labelOffset: [-12, -10] },
      { from: 'S0', to: 'S1', color: '#059669', label: 's = 50 m', labelOffset: [0, 14], width: 2 },
    ],
    angleArcs: [
      { vertex: 'P0', p1: 'Ph', p2: 'Pf', radius: 24, label: '45°', labelRadiusOffset: 15 },
    ],
    points: [
      { id: 'P0', x: 2.5, y: 0.9, dot: true, color: '#dc2626' },
      { id: 'Ph', x: 6.2, y: 0.9, dot: false },
      { id: 'Pf', x: 5.2, y: 3.6, dot: false },
      { id: 'S0', x: 1.6, y: -0.5, dot: false },
      { id: 'S1', x: 7.5, y: -0.5, dot: false },
    ],
  },

  'd2-p4-q1': {
    id: 'd2-p4-q1',
    title: 'Hình bình hành ABCD tâm O',
    bounds: { minX: -0.8, maxX: 7.5, minY: -0.8, maxY: 3.8 },
    polygons: [{ points: ['A', 'B', 'C', 'D'] }],
    segments: [
      { from: 'A', to: 'C', dashed: true, color: '#64748b' },
      { from: 'B', to: 'D', dashed: true, color: '#64748b' },
    ],
    points: [
      { id: 'A', x: 1.5, y: 3, label: 'A', labelOffset: [-12, -5] },
      { id: 'B', x: 6.5, y: 3, label: 'B', labelOffset: [8, -5] },
      { id: 'C', x: 5, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'D', x: 0, y: 0, label: 'D', labelOffset: [-13, 12] },
      { id: 'O', x: 3.25, y: 1.5, label: 'O', labelOffset: [0, -10], color: '#4f46e5' },
    ],
  },

  'd2-p4-q2': {
    id: 'd2-p4-q2',
    title: 'Ba lực cân bằng F₁, F₂, F₃ tác dụng tại O',
    bounds: { minX: -5, maxX: 3.8, minY: -2.6, maxY: 2.6 },
    segments: [
      { from: 'F1end', to: 'F12', dashed: true, color: '#64748b', showIn: 'solution' },
      { from: 'F2end', to: 'F12', dashed: true, color: '#64748b', showIn: 'solution' },
    ],
    vectors: [
      { from: 'O', to: 'F1end', color: '#0284c7', label: 'F₁ = 25 N', labelOffset: [16, -8] },
      { from: 'O', to: 'F2end', color: '#059669', label: 'F₂ = 25 N', labelOffset: [16, 14] },
      { from: 'O', to: 'F3end', color: '#dc2626', label: 'F₃', labelOffset: [0, -10] },
      { from: 'O', to: 'F12', color: '#7c3aed', dashed: true, label: 'F₁ + F₂', labelOffset: [10, -10], showIn: 'solution' },
    ],
    angleArcs: [
      { vertex: 'O', p1: 'F2end', p2: 'F1end', radius: 22, label: '60°', labelRadiusOffset: 15 },
    ],
    points: [
      { id: 'O', x: 0, y: 0, label: 'O (Ô tô)', labelOffset: [-22, -10] },
      { id: 'F1end', x: 2.165, y: 1.25, dot: false },
      { id: 'F2end', x: 2.165, y: -1.25, dot: false },
      { id: 'F12', x: 4.33, y: 0, dot: false, showIn: 'solution' },
      { id: 'F3end', x: -4.33, y: 0, dot: false },
    ],
  },

  'd2-p4-q3': {
    id: 'd2-p4-q3',
    title: 'Tam giác ABC trên Oxy và điểm M ∈ Ox',
    bounds: { minX: -2, maxX: 4, minY: -3, maxY: 2 },
    grid: { showGrid: true, showAxes: true, step: 1 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'G', to: 'M', dashed: true, color: '#dc2626', showIn: 'solution' },
    ],
    rightAngles: [
      { vertex: 'M', p1: 'G', p2: 'B_axis', showIn: 'solution' },
    ],
    points: [
      { id: 'A', x: 2, y: 1, label: 'A(2; 1)', labelOffset: [7, -6] },
      { id: 'B', x: -1, y: -2, label: 'B(-1; -2)', labelOffset: [-52, 14] },
      { id: 'C', x: 3, y: -2, label: 'C(3; -2)', labelOffset: [6, 14] },
      { id: 'G', x: 4 / 3, y: -1, label: 'G(4/3; -1)', labelOffset: [8, 12], color: '#059669', showIn: 'solution' },
      { id: 'M', x: 4 / 3, y: 0, label: 'M(4/3; 0)', labelOffset: [6, -9], color: '#dc2626', showIn: 'solution' },
      { id: 'B_axis', x: 3, y: 0, dot: false, showIn: 'solution' },
    ],
  },

  'd2-p4-q4': {
    id: 'd2-p4-q4',
    title: 'Tam giác ABC vuông tại A, trung tuyến AM',
    bounds: { minX: -0.8, maxX: 4.8, minY: -0.8, maxY: 2.8 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'B', label: 'a', labelOffset: [-10, 4] },
      { from: 'A', to: 'C', label: '2a', labelOffset: [0, 14] },
      { from: 'B', to: 'M', ticks: 1, color: 'transparent' },
      { from: 'M', to: 'C', ticks: 1, color: 'transparent' },
    ],
    vectors: [
      { from: 'A', to: 'M', color: '#4f46e5' },
      { from: 'B', to: 'C', color: '#059669' },
    ],
    rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C' }],
    points: [
      { id: 'A', x: 0, y: 0, label: 'A', labelOffset: [-13, 12] },
      { id: 'B', x: 0, y: 2, label: 'B', labelOffset: [-13, -5] },
      { id: 'C', x: 4, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'M', x: 2, y: 0.99999, label: 'M', labelOffset: [8, -7], color: '#4f46e5' },
    ],
  },

  // ==================== ĐỀ SỐ 03 ====================
  'd3-p1-q4': {
    id: 'd3-p1-q4',
    title: 'Tam giác ABC có b = 3, c = 5, A = 120°',
    bounds: { minX: -2.5, maxX: 5.8, minY: -0.8, maxY: 3.4 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'B', label: 'c = 5', labelOffset: [0, 14] },
      { from: 'A', to: 'C', label: 'b = 3', labelOffset: [-18, -4] },
      { from: 'B', to: 'C', label: 'a = ?', labelOffset: [14, -8], color: '#dc2626' },
    ],
    angleArcs: [
      { vertex: 'A', p1: 'B', p2: 'C', radius: 18, label: '120°', labelRadiusOffset: 15 },
    ],
    points: [
      { id: 'A', x: 0, y: 0, label: 'A', labelOffset: [-13, 12] },
      { id: 'B', x: 5, y: 0, label: 'B', labelOffset: [8, 12] },
      { id: 'C', x: -1.5, y: 2.598, label: 'C', labelOffset: [-10, -7] },
    ],
  },

  'd3-p1-q5': {
    id: 'd3-p1-q5',
    title: 'Lục giác đều ABCDEF tâm O',
    bounds: { minX: -3.9, maxX: 3.9, minY: -3.4, maxY: 3.4 },
    polygons: [{ points: ['A', 'B', 'C', 'D', 'E', 'F'] }],
    segments: [
      { from: 'A', to: 'D', dashed: true, color: '#94a3b8' },
      { from: 'B', to: 'E', dashed: true, color: '#94a3b8' },
      { from: 'F', to: 'C', dashed: true, color: '#94a3b8' },
    ],
    vectors: [
      { from: 'O', to: 'C', color: '#dc2626', width: 2.5 },
    ],
    points: [
      { id: 'A', x: -1.5, y: 2.598, label: 'A', labelOffset: [-12, -5] },
      { id: 'B', x: 1.5, y: 2.598, label: 'B', labelOffset: [7, -5] },
      { id: 'C', x: 3, y: 0, label: 'C', labelOffset: [9, 4] },
      { id: 'D', x: 1.5, y: -2.598, label: 'D', labelOffset: [7, 13] },
      { id: 'E', x: -1.5, y: -2.598, label: 'E', labelOffset: [-13, 13] },
      { id: 'F', x: -3, y: 0, label: 'F', labelOffset: [-16, 4] },
      { id: 'O', x: 0, y: 0, label: 'O', labelOffset: [-4, -9], color: '#4f46e5' },
    ],
  },

  'd3-p1-q6': {
    id: 'd3-p1-q6',
    title: 'Hình chữ nhật ABCD (AB = 6, AD = 8)',
    bounds: { minX: -1.2, maxX: 7.4, minY: -1, maxY: 9 },
    polygons: [{ points: ['A', 'B', 'C', 'D'] }],
    segments: [
      { from: 'A', to: 'B', label: '6', labelOffset: [0, -8] },
      { from: 'A', to: 'D', label: '8', labelOffset: [-12, 4] },
      { from: 'D', to: 'B', dashed: true, color: '#dc2626', showIn: 'solution' },
    ],
    vectors: [
      { from: 'A', to: 'B', color: '#4f46e5' },
      { from: 'A', to: 'D', color: '#059669' },
    ],
    rightAngles: [
      { vertex: 'A', p1: 'B', p2: 'D' },
      { vertex: 'B', p1: 'A', p2: 'C' },
      { vertex: 'C', p1: 'B', p2: 'D' },
      { vertex: 'D', p1: 'A', p2: 'C' },
    ],
    points: [
      { id: 'A', x: 0, y: 8, label: 'A', labelOffset: [-13, -5] },
      { id: 'B', x: 6, y: 8, label: 'B', labelOffset: [8, -5] },
      { id: 'C', x: 6, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'D', x: 0, y: 0, label: 'D', labelOffset: [-13, 12] },
    ],
  },

  'd3-p1-q7': {
    id: 'd3-p1-q7',
    title: 'Vectơ OM với M(3; -5) trên mặt phẳng Oxy',
    bounds: { minX: -1, maxX: 5, minY: -6, maxY: 2 },
    grid: { showGrid: true, showAxes: true, step: 1 },
    segments: [
      { from: 'M', to: 'Mx', dashed: true, color: '#94a3b8' },
      { from: 'M', to: 'My', dashed: true, color: '#94a3b8' },
    ],
    vectors: [
      { from: 'O', to: 'M', color: '#4f46e5', width: 2.3 },
      { from: 'O', to: 'I', color: '#059669', label: 'i', labelOffset: [0, -8] },
      { from: 'O', to: 'J', color: '#d97706', label: 'j', labelOffset: [-10, 0] },
    ],
    points: [
      { id: 'O', x: 0, y: 0, dot: false },
      { id: 'I', x: 1, y: 0, dot: false },
      { id: 'J', x: 0, y: 1, dot: false },
      { id: 'Mx', x: 3, y: 0, dot: false },
      { id: 'My', x: 0, y: -5, dot: false },
      { id: 'M', x: 3, y: -5, label: 'M(3; -5)', labelOffset: [8, 4], color: '#4f46e5' },
    ],
  },

  'd3-p2-q1': {
    id: 'd3-p2-q1',
    title: 'Tam giác ABC trong Oxy',
    bounds: { minX: -3, maxX: 6, minY: -4, maxY: 7 },
    grid: { showGrid: true, showAxes: true, step: 1 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'H', dashed: true, color: '#dc2626', showIn: 'solution' },
      { from: 'B', to: 'H', dashed: true, color: '#dc2626', showIn: 'solution' },
    ],
    points: [
      { id: 'A', x: -2, y: 6, label: 'A(-2; 6)', labelOffset: [-16, -8] },
      { id: 'B', x: 5, y: 5, label: 'B(5; 5)', labelOffset: [6, -6] },
      { id: 'C', x: 1, y: -3, label: 'C(1; -3)', labelOffset: [8, 4] },
      { id: 'H', x: 2, y: 4, label: 'H(2; 4)', labelOffset: [7, 13], color: '#dc2626', showIn: 'solution' },
    ],
  },

  'd3-p3-q1': {
    id: 'd3-p3-q1',
    title: 'Đo khoảng cách AB bên kia bờ sông từ C, D',
    bounds: { minX: -10, maxX: 74, minY: -12, maxY: 94 },
    polygons: [
      { points: ['C', 'D', 'A'], fill: 'rgba(79, 70, 229, 0.05)', stroke: '#4f46e5', strokeWidth: 1.5 },
      { points: ['C', 'D', 'B'], fill: 'rgba(5, 150, 105, 0.05)', stroke: '#059669', strokeWidth: 1.5 },
    ],
    segments: [
      { from: 'C', to: 'D', color: '#0f172a', width: 2.2, label: '60 m', labelOffset: [0, 15] },
      { from: 'A', to: 'B', color: '#dc2626', width: 2.2, dashed: true, label: 'AB = ?', labelOffset: [16, -8] },
    ],
    rightAngles: [{ vertex: 'D', p1: 'C', p2: 'B' }],
    angleArcs: [
      { vertex: 'C', p1: 'D', p2: 'A', radius: 22, label: '75°', labelRadiusOffset: 14 },
      { vertex: 'C', p1: 'D', p2: 'B', radius: 36, label: '30°', labelRadiusOffset: 15, color: '#059669', fill: 'rgba(5,150,105,0.12)' },
      { vertex: 'D', p1: 'A', p2: 'C', radius: 22, label: '60°', labelRadiusOffset: 15 },
    ],
    points: [
      { id: 'C', x: 0, y: 0, label: 'C', labelOffset: [-13, 12] },
      { id: 'D', x: 60, y: 0, label: 'D', labelOffset: [8, 12] },
      { id: 'A', x: 19.02, y: 70.98, label: 'A', labelOffset: [-12, -8], color: '#4f46e5' },
      { id: 'B', x: 60, y: 34.64, label: 'B', labelOffset: [9, -4], color: '#dc2626' },
    ],
  },

  'd3-p3-q2': {
    id: 'd3-p3-q2',
    title: 'Tam giác ABC, trung điểm I của MN, AI cắt BC tại P',
    bounds: { minX: -0.8, maxX: 6.8, minY: -0.9, maxY: 4.9 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'M', to: 'N', color: '#0284c7', width: 1.7 },
      { from: 'A', to: 'P', color: '#dc2626', width: 1.8 },
      { from: 'M', to: 'I', ticks: 1, color: 'transparent' },
      { from: 'I', to: 'N', ticks: 1, color: 'transparent' },
    ],
    points: [
      { id: 'A', x: 1.2, y: 4.2, label: 'A', labelOffset: [-4, -10] },
      { id: 'B', x: 0, y: 0, label: 'B', labelOffset: [-13, 12] },
      { id: 'C', x: 6, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'M', x: 0.9, y: 3.15, label: 'M', labelOffset: [-16, 2], color: '#0284c7' },
      { id: 'N', x: 2.8, y: 2.8, label: 'N', labelOffset: [8, -4], color: '#0284c7' },
      { id: 'I', x: 1.85, y: 2.975, label: 'I', labelOffset: [-4, 14], color: '#dc2626' },
      { id: 'P', x: 3.429, y: 0, label: 'P', labelOffset: [0, 14], color: '#dc2626' },
    ],
  },

  'd3-p3-q3': {
    id: 'd3-p3-q3',
    title: 'Kéo xe đẩy quãng đường 40 m với góc 60°',
    bounds: { minX: -1, maxX: 9, minY: -1, maxY: 4.6 },
    groundHatches: [{ x1: -0.5, y1: 0, x2: 8.5, y2: 0, side: 'below' }],
    boxes: [{ cx: 1.6, cy: 0.75, w: 1.8, h: 1.5, label: 'Xe' }],
    segments: [{ from: 'P0', to: 'Ph', dashed: true, color: '#64748b' }],
    vectors: [
      { from: 'P0', to: 'Pf', color: '#dc2626', label: 'F = ?', labelOffset: [-12, -8] },
      { from: 'S0', to: 'S1', color: '#059669', label: 's = 40 m', labelOffset: [0, 14], width: 2 },
    ],
    angleArcs: [
      { vertex: 'P0', p1: 'Ph', p2: 'Pf', radius: 22, label: '60°', labelRadiusOffset: 14 },
    ],
    points: [
      { id: 'P0', x: 2.5, y: 0.9, dot: true, color: '#dc2626' },
      { id: 'Ph', x: 6.2, y: 0.9, dot: false },
      { id: 'Pf', x: 4.3, y: 4.02, dot: false },
      { id: 'S0', x: 1.6, y: -0.5, dot: false },
      { id: 'S1', x: 7.5, y: -0.5, dot: false },
    ],
  },

  'd3-p4-q1': {
    id: 'd3-p4-q1',
    title: 'Hình thoi ABCD tâm O, cạnh a, góc BAD = 60°',
    bounds: { minX: -0.9, maxX: 6.9, minY: -0.9, maxY: 4.2 },
    polygons: [{ points: ['A', 'B', 'C', 'D'] }],
    segments: [
      { from: 'A', to: 'C', dashed: true, color: '#64748b' },
      { from: 'B', to: 'D', dashed: true, color: '#64748b' },
      { from: 'A', to: 'B', label: 'a', labelOffset: [-10, -4] },
      { from: 'A', to: 'D', label: 'a', labelOffset: [0, 14] },
    ],
    angleArcs: [
      { vertex: 'A', p1: 'D', p2: 'B', radius: 24, label: '60°', labelRadiusOffset: 15 },
    ],
    points: [
      { id: 'A', x: 0, y: 0, label: 'A', labelOffset: [-13, 12] },
      { id: 'B', x: 2, y: 3.464, label: 'B', labelOffset: [-6, -8] },
      { id: 'C', x: 6, y: 3.464, label: 'C', labelOffset: [7, -6] },
      { id: 'D', x: 4, y: 0, label: 'D', labelOffset: [7, 12] },
      { id: 'O', x: 3, y: 1.732, label: 'O', labelOffset: [2, -10], color: '#4f46e5' },
    ],
  },

  'd3-p4-q2': {
    id: 'd3-p4-q2',
    title: 'Vận tốc ca nô v₁ và dòng nước v₂ hợp góc 120°',
    bounds: { minX: -3.2, maxX: 6.5, minY: -1, maxY: 5.5 },
    segments: [
      { from: 'V1', to: 'Vsum', dashed: true, color: '#64748b', showIn: 'solution' },
      { from: 'V2', to: 'Vsum', dashed: true, color: '#64748b', showIn: 'solution' },
    ],
    vectors: [
      { from: 'O', to: 'V2', color: '#0284c7', label: 'v₂ = 4 km/h', labelOffset: [8, 15] },
      { from: 'O', to: 'V1', color: '#059669', label: 'v₁ = 10 km/h', labelOffset: [-34, -4] },
      { from: 'O', to: 'Vsum', color: '#dc2626', label: 'v = v₁ + v₂', labelOffset: [16, -8], showIn: 'solution' },
    ],
    angleArcs: [
      { vertex: 'O', p1: 'V2', p2: 'V1', radius: 22, label: '120°', labelRadiusOffset: 15 },
    ],
    points: [
      { id: 'O', x: 0, y: 0, label: 'A', labelOffset: [-12, 12] },
      { id: 'V2', x: 2.5, y: 0, label: 'B', labelOffset: [7, 12], showIn: 'solution' },
      { id: 'V1', x: -2.5, y: 4.33, label: 'A₁', labelOffset: [-14, -4], showIn: 'solution' },
      { id: 'Vsum', x: 0, y: 4.33, label: 'C', labelOffset: [8, -4], showIn: 'solution' },
    ],
  },

  'd3-p4-q3': {
    id: 'd3-p4-q3',
    title: 'Tìm M ∈ Ox để chu vi tam giác MAB nhỏ nhất',
    bounds: { minX: -0.5, maxX: 5.5, minY: -3, maxY: 5 },
    grid: { showGrid: true, showAxes: true, step: 1 },
    segments: [
      { from: 'A', to: 'B', color: '#1e293b', width: 1.8 },
      { from: 'A', to: 'M', color: '#4f46e5', width: 1.8 },
      { from: 'B', to: 'M', color: '#4f46e5', width: 1.8 },
      { from: 'A', to: 'Aprime', dashed: true, color: '#dc2626', showIn: 'solution' },
      { from: 'Aprime', to: 'B', dashed: true, color: '#059669', showIn: 'solution' },
    ],
    points: [
      { id: 'A', x: 1, y: 2, label: 'A(1; 2)', labelOffset: [-48, -4] },
      { id: 'B', x: 4, y: 4, label: 'B(4; 4)', labelOffset: [7, -6] },
      { id: 'M', x: 2, y: 0, label: 'M?', labelOffset: [-6, 15], color: '#4f46e5', showIn: 'question' },
      { id: 'Msol', x: 2, y: 0, label: 'M(2; 0)', labelOffset: [8, 14], color: '#dc2626', showIn: 'solution' },
      { id: 'Aprime', x: 1, y: -2, label: "A'(1; -2)", labelOffset: [8, 4], color: '#dc2626', showIn: 'solution' },
    ],
  },

  'd3-p4-q4': {
    id: 'd3-p4-q4',
    title: 'Tam giác đều ABC cạnh a, M trung điểm BC, NC = 2NA',
    bounds: { minX: -0.8, maxX: 5.8, minY: -0.8, maxY: 4.9 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'B', to: 'M', ticks: 1, color: 'transparent' },
      { from: 'M', to: 'C', ticks: 1, color: 'transparent' },
      { from: 'A', to: 'B', label: 'a', labelOffset: [-10, -4] },
    ],
    vectors: [
      { from: 'A', to: 'M', color: '#4f46e5' },
      { from: 'B', to: 'N', color: '#dc2626' },
    ],
    points: [
      { id: 'A', x: 2.5, y: 4.33, label: 'A', labelOffset: [0, -10] },
      { id: 'B', x: 0, y: 0, label: 'B', labelOffset: [-13, 12] },
      { id: 'C', x: 5, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'M', x: 2.5, y: 0, label: 'M', labelOffset: [0, 14], color: '#4f46e5' },
      { id: 'N', x: 2.5 + (5 - 2.5) / 3, y: 4.33 * (2 / 3), label: 'N', labelOffset: [9, -4], color: '#dc2626' },
    ],
  },

  // ==================== ĐỀ SỐ 04 ====================
  'd4-p1-q4': {
    id: 'd4-p1-q4',
    title: 'Tam giác ABC có ba cạnh a = 5, b = 6, c = 7',
    bounds: { minX: -0.8, maxX: 5.8, minY: -0.8, maxY: 6.4 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'B', to: 'C', label: 'a = 5', labelOffset: [0, 14] },
      { from: 'A', to: 'C', label: 'b = 6', labelOffset: [16, -4] },
      { from: 'A', to: 'B', label: 'c = 7', labelOffset: [-16, -4] },
    ],
    points: [
      { id: 'B', x: 0, y: 0, label: 'B', labelOffset: [-13, 12] },
      { id: 'C', x: 5, y: 0, label: 'C', labelOffset: [8, 12] },
      // xA = (49 + 25 - 36)/(2*5) = 3.8; yA = sqrt(49 - 14.44) = 5.879
      { id: 'A', x: 3.8, y: 5.879, label: 'A', labelOffset: [0, -10] },
    ],
  },

  'd4-p1-q6': {
    id: 'd4-p1-q6',
    title: 'Tam giác ABC trọng tâm G và điểm M tùy ý',
    bounds: { minX: -0.8, maxX: 6.8, minY: -0.8, maxY: 4.8 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'Ma', dashed: true, color: '#94a3b8' },
      { from: 'B', to: 'Mb', dashed: true, color: '#94a3b8' },
    ],
    vectors: [
      { from: 'M', to: 'A', color: '#0284c7', dashed: true },
      { from: 'M', to: 'B', color: '#0284c7', dashed: true },
      { from: 'M', to: 'C', color: '#0284c7', dashed: true },
      { from: 'M', to: 'G', color: '#dc2626', width: 2.3 },
    ],
    points: [
      { id: 'A', x: 2.4, y: 4.2, label: 'A', labelOffset: [0, -10] },
      { id: 'B', x: 0, y: 0, label: 'B', labelOffset: [-13, 12] },
      { id: 'C', x: 6, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'Ma', x: 3, y: 0, dot: false },
      { id: 'Mb', x: 4.2, y: 2.1, dot: false },
      { id: 'G', x: 2.8, y: 1.4, label: 'G', labelOffset: [-12, -6], color: '#dc2626' },
      { id: 'M', x: 5.8, y: 3.4, label: 'M', labelOffset: [8, -4], color: '#0284c7' },
    ],
  },

  'd4-p1-q10': {
    id: 'd4-p1-q10',
    title: 'Tam giác đều ABC cạnh 4',
    bounds: { minX: -0.8, maxX: 4.8, minY: -0.8, maxY: 4.2 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'C', label: '4', labelOffset: [10, -4] },
    ],
    vectors: [
      { from: 'A', to: 'B', color: '#4f46e5', label: 'AB', labelOffset: [-14, -4] },
      { from: 'B', to: 'C', color: '#059669', label: 'BC', labelOffset: [0, 14] },
    ],
    angleArcs: [
      { vertex: 'B', p1: 'C', p2: 'A', radius: 18, label: '60°', labelRadiusOffset: 14 },
    ],
    points: [
      { id: 'A', x: 2, y: 3.464, label: 'A', labelOffset: [0, -10] },
      { id: 'B', x: 0, y: 0, label: 'B', labelOffset: [-13, 12] },
      { id: 'C', x: 4, y: 0, label: 'C', labelOffset: [8, 12] },
    ],
  },

  'd4-p2-q1': {
    id: 'd4-p2-q1',
    title: 'Tam giác ABC trong mặt phẳng Oxy',
    bounds: { minX: -2, maxX: 6, minY: -3, maxY: 7 },
    grid: { showGrid: true, showAxes: true, step: 1 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'K', to: 'M', dashed: true, color: '#dc2626', showIn: 'solution' },
    ],
    points: [
      { id: 'A', x: -1, y: 2, label: 'A(-1; 2)', labelOffset: [-52, -4] },
      { id: 'B', x: 3, y: -2, label: 'B(3; -2)', labelOffset: [6, 12] },
      { id: 'C', x: 5, y: 6, label: 'C(5; 6)', labelOffset: [6, -6] },
      { id: 'K', x: 3, y: 3, label: 'K(3; 3)', labelOffset: [7, -4], color: '#dc2626', showIn: 'solution' },
      { id: 'M', x: 3, y: 0, label: 'M(3; 0)', labelOffset: [7, -8], color: '#059669', showIn: 'solution' },
    ],
  },

  'd4-p3-q1': {
    id: 'd4-p3-q1',
    title: 'Công viên tứ giác lồi ABCD',
    bounds: { minX: -8, maxX: 90, minY: -10, maxY: 54 },
    polygons: [{ points: ['A', 'B', 'C', 'D'], fill: 'rgba(16, 185, 129, 0.10)', stroke: '#059669' }],
    segments: [
      { from: 'A', to: 'B', label: '50 m', labelOffset: [-18, -4] },
      { from: 'B', to: 'C', label: '30 m', labelOffset: [0, -8] },
      { from: 'C', to: 'D', label: '50 m', labelOffset: [18, -4] },
      { from: 'D', to: 'A', label: '80 m', labelOffset: [0, 15] },
      { from: 'B', to: 'D', dashed: true, color: '#dc2626', label: 'BD', labelOffset: [8, -8], showIn: 'solution' },
    ],
    angleArcs: [
      { vertex: 'A', p1: 'D', p2: 'B', radius: 24, label: '60°', labelRadiusOffset: 15 },
    ],
    points: [
      { id: 'A', x: 0, y: 0, label: 'A', labelOffset: [-13, 12] },
      { id: 'D', x: 80, y: 0, label: 'D', labelOffset: [8, 12] },
      { id: 'B', x: 25, y: 43.301, label: 'B', labelOffset: [-10, -7] },
      { id: 'C', x: 55, y: 43.301, label: 'C', labelOffset: [8, -7] },
    ],
  },

  'd4-p3-q2': {
    id: 'd4-p3-q2',
    title: 'Tam giác đều ABC cạnh 6, điểm M thỏa MA + 2MB + 3MC = 0',
    bounds: { minX: -0.9, maxX: 6.9, minY: -0.9, maxY: 6.1 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'M', color: '#dc2626', width: 2 },
      { from: 'E', to: 'M', dashed: true, color: '#4f46e5', showIn: 'solution' },
      { from: 'F', to: 'M', dashed: true, color: '#4f46e5', showIn: 'solution' },
      { from: 'A', to: 'B', label: '6', labelOffset: [-12, -4] },
    ],
    points: [
      { id: 'A', x: 3, y: 5.196, label: 'A', labelOffset: [0, -10] },
      { id: 'B', x: 0, y: 0, label: 'B', labelOffset: [-13, 12] },
      { id: 'C', x: 6, y: 0, label: 'C', labelOffset: [8, 12] },
      { id: 'M', x: 3.5, y: 0.866, label: 'M', labelOffset: [9, 6], color: '#dc2626' },
      { id: 'E', x: 2, y: 3.464, label: 'E', labelOffset: [-14, -4], color: '#4f46e5', showIn: 'solution' },
      { id: 'F', x: 4.5, y: 2.598, label: 'F', labelOffset: [9, -4], color: '#4f46e5', showIn: 'solution' },
    ],
  },

  'd4-p3-q3': {
    id: 'd4-p3-q3',
    title: 'Xe đẩy trượt xuống con dốc nghiêng 30°',
    bounds: { minX: -1.5, maxX: 9.5, minY: -0.8, maxY: 5.5 },
    groundHatches: [{ x1: -1, y1: 0, x2: 9, y2: 0, side: 'below' }],
    polygons: [{ points: ['Bot', 'Right', 'Top'], fill: 'rgba(148, 163, 184, 0.16)', stroke: '#475569' }],
    boxes: [{ cx: 2.85, cy: 3.41, w: 1.5, h: 1.0, angleDeg: -30 }],
    vectors: [
      { from: 'CartC', to: 'Ptip', color: '#dc2626', label: 'P = 600 N', labelOffset: [-36, 12] },
      { from: 'CartC', to: 'Dtip', color: '#059669', label: 'd = 15 m', labelOffset: [26, -12] },
    ],
    angleArcs: [
      { vertex: 'Right', p1: 'Top', p2: 'Bot', radius: 28, label: '30°', labelRadiusOffset: 16 },
      { vertex: 'CartC', p1: 'Ptip', p2: 'Dtip', radius: 22, label: '60°', labelRadiusOffset: 16, showIn: 'solution' },
    ],
    rightAngles: [{ vertex: 'Bot', p1: 'Right', p2: 'Top' }],
    points: [
      { id: 'Bot', x: 0, y: 0, dot: false },
      { id: 'Right', x: 7.794, y: 0, dot: false },
      { id: 'Top', x: 0, y: 4.5, dot: false },
      { id: 'CartC', x: 2.6, y: 3.0, dot: true, radius: 2.5, color: '#dc2626' },
      { id: 'Ptip', x: 2.6, y: 0.7, dot: false },
      { id: 'Dtip', x: 4.76, y: 1.75, dot: false },
    ],
    labels: [
      { x: 2.85, y: 3.55, text: 'Xe', color: '#312e81', size: 11, bold: true },
    ],
  },

  'd4-p4-q2': {
    id: 'd4-p4-q2',
    title: 'Đèn trang trí treo tại O bằng hai dây OA, OB',
    bounds: { minX: -0.6, maxX: 6.2, minY: -1.1, maxY: 4.3 },
    groundHatches: [{ x1: -0.4, y1: 3.6, x2: 6.0, y2: 3.6, side: 'above' }],
    segments: [
      { from: 'A', to: 'O', color: '#475569', width: 2 },
      { from: 'B', to: 'O', color: '#475569', width: 2 },
      { from: 'C', to: 'D', dashed: true, color: '#64748b', showIn: 'solution' },
      { from: 'E', to: 'D', dashed: true, color: '#64748b', showIn: 'solution' },
    ],
    vectors: [
      { from: 'O', to: 'Ptip', color: '#dc2626', label: 'P = 100 N', labelOffset: [34, 4] },
      { from: 'O', to: 'C', color: '#0284c7', label: 'T₁', labelOffset: [-8, -12], showIn: 'solution' },
      { from: 'O', to: 'E', color: '#059669', label: 'T₂', labelOffset: [16, 10], showIn: 'solution' },
      { from: 'O', to: 'D', color: '#7c3aed', dashed: true, label: '-P', labelOffset: [12, -14], showIn: 'solution' },
    ],
    angleArcs: [
      { vertex: 'A', p1: 'B', p2: 'O', radius: 30, label: '30°', labelRadiusOffset: 15 },
      { vertex: 'B', p1: 'O', p2: 'A', radius: 22, label: '60°', labelRadiusOffset: 15 },
    ],
    rightAngles: [{ vertex: 'O', p1: 'A', p2: 'B' }],
    points: [
      { id: 'A', x: 0, y: 3.6, label: 'A', labelOffset: [-12, 12] },
      { id: 'B', x: 5.6, y: 3.6, label: 'B', labelOffset: [7, 12] },
      { id: 'O', x: 4.2, y: 1.175, label: 'O (Đèn)', labelOffset: [-52, 8] },
      { id: 'Ptip', x: 4.2, y: -0.4, dot: false },
      { id: 'D', x: 4.2, y: 2.625, label: 'D', labelOffset: [-13, -4], dot: false, showIn: 'solution' },
      { id: 'C', x: 3.572, y: 1.538, label: 'C', labelOffset: [-12, 12], dot: false, showIn: 'solution' },
      { id: 'E', x: 4.828, y: 2.263, label: 'E', labelOffset: [12, 2], dot: false, showIn: 'solution' },
    ],
  },

  'd4-p4-q3': {
    id: 'd4-p4-q3',
    title: 'Đường cao AH của tam giác ABC trong Oxy',
    bounds: { minX: -2, maxX: 9, minY: 0, maxY: 7 },
    grid: { showGrid: true, showAxes: true, step: 1 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'H', color: '#dc2626', width: 2 },
    ],
    rightAngles: [{ vertex: 'H', p1: 'A', p2: 'C', color: '#dc2626' }],
    points: [
      { id: 'A', x: 1, y: 6, label: 'A(1; 6)', labelOffset: [8, -5] },
      { id: 'B', x: -1, y: 2, label: 'B(-1; 2)', labelOffset: [-52, 12] },
      { id: 'C', x: 8, y: 5, label: 'C(8; 5)', labelOffset: [6, -6] },
      { id: 'H', x: 2, y: 3, label: 'H?', labelOffset: [8, 13], color: '#dc2626', showIn: 'question' },
      { id: 'Hsol', x: 2, y: 3, label: 'H(2; 3)', labelOffset: [8, 13], color: '#dc2626', showIn: 'solution' },
    ],
  },

  'd4-p4-q4': {
    id: 'd4-p4-q4',
    title: 'Tam giác ABC (AB = 6, AC = 10, BC = 14) và trung tuyến AM',
    bounds: { minX: -6, maxX: 7, minY: -1, maxY: 9.6 },
    polygons: [{ points: ['A', 'B', 'C'] }],
    segments: [
      { from: 'A', to: 'B', label: '6', labelOffset: [0, 14] },
      { from: 'A', to: 'C', label: '10', labelOffset: [-14, 0] },
      { from: 'B', to: 'M', ticks: 1, label: '7', labelOffset: [10, -4] },
      { from: 'M', to: 'C', ticks: 1, label: '7', labelOffset: [10, -4] },
    ],
    vectors: [
      { from: 'A', to: 'M', color: '#4f46e5' },
      { from: 'B', to: 'C', color: '#059669' },
    ],
    points: [
      { id: 'A', x: 0, y: 0, label: 'A', labelOffset: [-13, 12] },
      { id: 'B', x: 6, y: 0, label: 'B', labelOffset: [8, 12] },
      { id: 'C', x: -5, y: 8.66, label: 'C', labelOffset: [-12, -5] },
      { id: 'M', x: 0.5, y: 4.33, label: 'M', labelOffset: [9, -4], color: '#4f46e5' },
    ],
  },
};
