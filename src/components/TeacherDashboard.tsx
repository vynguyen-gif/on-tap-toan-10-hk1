import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  FileText,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Trash2,
  Unlock,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import type {
  ExamData,
  ExamId,
  TeacherAttemptRecord,
  UserProfile,
  WorkspaceViewMode,
} from '../types/exam';
import { teacherApi } from '../services/api';
import { formatScoreVi } from '../utils/grading';

interface TeacherDashboardProps {
  user: UserProfile;
  exams: ExamData[];
  onReviewStudentAttempt: (attempt: TeacherAttemptRecord) => void;
  onOpenTeachingExam: (examId: ExamId, viewMode: WorkspaceViewMode) => void;
  onOpenChangePassword: () => void;
  onLogout: () => void;
}

type TeacherTab = 'students' | 'results' | 'exams';

interface GeneratedCred {
  student: UserProfile;
  plainPassword: string;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}p ${s.toString().padStart(2, '0')}s`;
}

function formatDateTime(ts: number): string {
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ts));
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  user,
  exams,
  onReviewStudentAttempt,
  onOpenTeachingExam,
  onOpenChangePassword,
  onLogout,
}) => {
  const [tab, setTab] = useState<TeacherTab>('students');
  const [students, setStudents] = useState<UserProfile[]>([]);
  const [attempts, setAttempts] = useState<TeacherAttemptRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Single student form
  const [singleName, setSingleName] = useState('');
  const [singleClass, setSingleClass] = useState('');
  const [singleUser, setSingleUser] = useState('');
  const [singlePass, setSinglePass] = useState('');
  const [creatingSingle, setCreatingSingle] = useState(false);

  // Batch import
  const [batchText, setBatchText] = useState('');
  const [creatingBatch, setCreatingBatch] = useState(false);
  const [batchResults, setBatchResults] = useState<GeneratedCred[]>([]);

  // Reset password modal
  const [resetTarget, setResetTarget] = useState<UserProfile | null>(null);
  const [resetPasswordVal, setResetPasswordVal] = useState('');

  // Filters
  const [studentSearch, setStudentSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [examFilter, setExamFilter] = useState<string>('all');
  const [teachExamId, setTeachExamId] = useState<ExamId>(exams[0]?.id ?? 'de-01');
  const [teachViewMode, setTeachViewMode] = useState<WorkspaceViewMode>('single');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await teacherApi.getOverview();
      setStudents(res.students);
      setAttempts(res.attempts);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const classOptions = useMemo(() => {
    const set = new Set<string>();
    students.forEach((s) => {
      if (s.className) set.add(s.className);
    });
    return Array.from(set).sort();
  }, [students]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return students.filter((s) => {
      if (classFilter !== 'all' && s.className !== classFilter) return false;
      if (!q) return true;
      return (
        s.fullName.toLowerCase().includes(q) ||
        s.username.toLowerCase().includes(q) ||
        s.className.toLowerCase().includes(q)
      );
    });
  }, [students, studentSearch, classFilter]);

  const filteredAttempts = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return attempts.filter((a) => {
      if (classFilter !== 'all' && a.className !== classFilter) return false;
      if (examFilter !== 'all' && a.examId !== examFilter) return false;
      if (!q) return true;
      return (
        a.studentName.toLowerCase().includes(q) ||
        a.studentUsername.toLowerCase().includes(q) ||
        a.className.toLowerCase().includes(q)
      );
    });
  }, [attempts, classFilter, examFilter, studentSearch]);

  const analytics = useMemo(() => {
    const distinctStudents = new Set(filteredAttempts.map((a) => a.userId)).size;
    const avgScore =
      filteredAttempts.length > 0
        ? filteredAttempts.reduce((acc, a) => acc + a.totalScore, 0) / filteredAttempts.length
        : 0;
    const maxScore =
      filteredAttempts.length > 0
        ? Math.max(...filteredAttempts.map((a) => a.totalScore))
        : null;

    // Count wrong question frequencies
    const wrongCounts = new Map<string, { examId: ExamId; qId: string; count: number }>();
    for (const a of filteredAttempts) {
      for (const qId of a.wrongQuestionIds) {
        const key = `${a.examId}:${qId}`;
        const prev = wrongCounts.get(key);
        if (prev) prev.count += 1;
        else wrongCounts.set(key, { examId: a.examId, qId, count: 1 });
      }
    }
    const topWrong = Array.from(wrongCounts.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    return { distinctStudents, avgScore, maxScore, topWrong };
  }, [filteredAttempts]);

  const handleCreateSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setCreatingSingle(true);
    try {
      const { student } = await teacherApi.createStudent({
        fullName: singleName,
        className: singleClass,
        username: singleUser,
        password: singlePass,
      });
      setStudents((prev) => [...prev, student]);
      setBatchResults([{ student, plainPassword: singlePass }]);
      setSingleName('');
      setSingleClass('');
      setSingleUser('');
      setSinglePass('');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setCreatingSingle(false);
    }
  };

  const handleCreateBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const lines = batchText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const items = lines.map((line) => {
      const sep = line.includes('|') ? '|' : line.includes('\t') ? '\t' : ',';
      const parts = line.split(sep).map((p) => p.trim());
      return {
        fullName: parts[0] ?? '',
        className: parts[1] ?? '',
        username: parts[2] ?? '',
        password: parts[3] ?? '',
      };
    });

    setCreatingBatch(true);
    try {
      const res = await teacherApi.createBatchStudents(items);
      if (res.created.length > 0) {
        setStudents((prev) => [...prev, ...res.created.map((c) => c.student)]);
        setBatchResults(res.created);
        setBatchText('');
      }
      if (res.errors.length > 0) {
        setError(res.errors.join(' • '));
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setCreatingBatch(false);
    }
  };

  const handleDownloadCsv = (rows: GeneratedCred[]) => {
    const header = 'Ho va ten,Lop,Ten dang nhap,Mat khau\n';
    const body = rows
      .map(
        (r) =>
          `"${r.student.fullName.replace(/"/g, '""')}","${r.student.className.replace(/"/g, '""')}","${r.student.username}","${r.plainPassword}"`
      )
      .join('\n');
    const blob = new Blob(['\uFEFF' + header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'danh-sach-tai-khoan-hoc-sinh.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleToggleActive = async (stu: UserProfile) => {
    try {
      const { student } = await teacherApi.updateStudent({
        studentId: stu.id,
        active: !stu.active,
      });
      setStudents((prev) => prev.map((s) => (s.id === stu.id ? student : s)));
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleConfirmResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    try {
      await teacherApi.updateStudent({
        studentId: resetTarget.id,
        newPassword: resetPasswordVal,
      });
      setResetTarget(null);
      setResetPasswordVal('');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleDeleteStudent = async (stu: UserProfile) => {
    if (!window.confirm(`Xóa tài khoản học sinh "${stu.fullName}" và toàn bộ bài làm của em này?`)) {
      return;
    }
    try {
      await teacherApi.deleteStudent(stu.id);
      setStudents((prev) => prev.filter((s) => s.id !== stu.id));
      setAttempts((prev) => prev.filter((a) => a.userId !== stu.id));
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleDeleteAttempt = async (attId: string) => {
    if (!window.confirm('Xóa lượt làm bài này?')) return;
    try {
      await teacherApi.deleteAttempt(attId);
      setAttempts((prev) => prev.filter((a) => a.id !== attId));
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const describeQuestion = (examId: ExamId, qId: string): string => {
    const ex = exams.find((e) => e.id === examId);
    if (!ex) return qId;
    const all = [...ex.part1, ...ex.part2, ...ex.part3, ...ex.part4];
    const q = all.find((x) => x.id === qId);
    if (!q) return qId;
    const pName = q.part === 1 ? 'P.I' : q.part === 2 ? 'P.II' : q.part === 3 ? 'P.III' : 'P.IV';
    return `${ex.code} • ${pName} Câu ${q.number} (${q.topic})`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Compact Teacher Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Shield className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Giao diện Giáo viên – Toán 10 HK1
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-1.5 text-xs font-semibold text-indigo-800">
              {user.fullName}
            </span>
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600 cursor-pointer"
              title="Làm mới dữ liệu"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Làm mới
            </button>
            <button
              type="button"
              onClick={onOpenChangePassword}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              Đổi mật khẩu
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 px-2.5 py-1.5 text-xs font-semibold text-rose-700 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Đăng xuất
            </button>
          </div>
        </div>

        {/* Teacher Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-1.5 border-t border-slate-100 py-2 overflow-x-auto">
          {[
            { id: 'students', label: `Tài khoản học sinh (${students.length})`, icon: Users },
            { id: 'results', label: `Kết quả lớp (${attempts.length})`, icon: BarChart3 },
            { id: 'exams', label: 'Xem đề & Giảng dạy (4 đề)', icon: BookOpen },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as TeacherTab)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* TAB 1: STUDENT ACCOUNTS */}
        {tab === 'students' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Forms */}
            <div className="lg:col-span-5 space-y-5">
              {/* Single Create */}
              <form
                onSubmit={handleCreateSingle}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5"
              >
                <h2 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <UserPlus className="w-4 h-4 text-indigo-600" />
                  Cấp tài khoản cho 1 học sinh
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      required
                      value={singleName}
                      onChange={(e) => setSingleName(e.target.value)}
                      placeholder="Nguyễn Văn An"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Lớp
                    </label>
                    <input
                      type="text"
                      value={singleClass}
                      onChange={(e) => setSingleClass(e.target.value)}
                      placeholder="10A1"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Tên đăng nhập *
                    </label>
                    <input
                      type="text"
                      required
                      value={singleUser}
                      onChange={(e) => setSingleUser(e.target.value)}
                      placeholder="an.10a1"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Mật khẩu *
                    </label>
                    <input
                      type="text"
                      required
                      minLength={4}
                      value={singlePass}
                      onChange={(e) => setSinglePass(e.target.value)}
                      placeholder="Tối thiểu 4 ký tự"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={creatingSingle}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {creatingSingle ? 'Đang tạo...' : 'Tạo tài khoản'}
                </button>
              </form>

              {/* Batch Import */}
              <form
                onSubmit={handleCreateBatch}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
              >
                <h2 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Upload className="w-4 h-4 text-emerald-600" />
                  Tạo hàng loạt cả lớp
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Mỗi dòng nhập <code>Họ tên, Lớp</code> (hệ thống tự tạo tên đăng nhập &amp; mật khẩu),
                  hoặc <code>Họ tên, Lớp, username, password</code>:
                </p>
                <textarea
                  rows={5}
                  value={batchText}
                  onChange={(e) => setBatchText(e.target.value)}
                  placeholder={'Nguyễn Văn An, 10A1\nTrần Thị Bình, 10A1\nLê Hoàng Nam, 10A2, nam10a2, 123456'}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs font-mono text-slate-800 outline-none focus:bg-white focus:border-emerald-500"
                />
                <button
                  type="submit"
                  disabled={creatingBatch || !batchText.trim()}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-sm py-2.5 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  {creatingBatch ? 'Đang tạo hàng loạt...' : 'Tạo danh sách tài khoản'}
                </button>
              </form>

              {/* Generated Credentials Sheet */}
              {batchResults.length > 0 && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                      <Check className="w-4 h-4" />
                      Tài khoản vừa tạo ({batchResults.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDownloadCsv(batchResults)}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 text-xs font-bold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Tải CSV phát HS
                    </button>
                  </div>
                  <div className="max-h-56 overflow-y-auto rounded-xl bg-white border border-emerald-200 divide-y divide-slate-100 text-xs">
                    {batchResults.map((item) => (
                      <div key={item.student.id} className="px-3 py-2 flex items-center justify-between gap-2">
                        <div className="font-semibold text-slate-800">
                          {item.student.fullName}{' '}
                          {item.student.className && (
                            <span className="text-slate-400">({item.student.className})</span>
                          )}
                        </div>
                        <div className="font-mono text-indigo-700">
                          {item.student.username} / <strong>{item.plainPassword}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Student List */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-bold text-slate-900 text-base">
                  Danh sách tài khoản học sinh ({filteredStudents.length})
                </h2>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      placeholder="Tìm tên, lớp, username..."
                      className="rounded-xl border border-slate-200 pl-8 pr-3 py-1.5 text-xs outline-none focus:border-indigo-500"
                    />
                  </div>

                  <select
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none"
                  >
                    <option value="all">Tất cả lớp</option>
                    {classOptions.map((c) => (
                      <option key={c} value={c}>
                        Lớp {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {filteredStudents.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
                  Chưa có tài khoản học sinh nào. Hãy tạo tài khoản ở cột bên trái.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold uppercase text-slate-500">
                        <th className="py-2 pr-3">Học sinh</th>
                        <th className="py-2 px-2">Lớp</th>
                        <th className="py-2 px-2">Tên đăng nhập</th>
                        <th className="py-2 px-2">Số lượt / Cao nhất</th>
                        <th className="py-2 pl-2 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredStudents.map((stu) => {
                        const stuAtts = attempts.filter((a) => a.userId === stu.id);
                        const best =
                          stuAtts.length > 0
                            ? Math.max(...stuAtts.map((a) => a.totalScore))
                            : null;
                        return (
                          <tr key={stu.id} className={!stu.active ? 'bg-slate-50 opacity-60' : ''}>
                            <td className="py-2.5 pr-3 font-semibold text-slate-800">
                              {stu.fullName}
                              {!stu.active && (
                                <span className="ml-1.5 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                                  Đã khóa
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-2 text-xs font-semibold text-slate-600">
                              {stu.className || '—'}
                            </td>
                            <td className="py-2.5 px-2 font-mono text-xs text-indigo-700">
                              {stu.username}
                            </td>
                            <td className="py-2.5 px-2 text-xs text-slate-600">
                              {stuAtts.length} lượt •{' '}
                              <strong className="text-emerald-700">
                                {best !== null ? `${formatScoreVi(best)}đ` : '—'}
                              </strong>
                            </td>
                            <td className="py-2.5 pl-2 text-right whitespace-nowrap space-x-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setResetTarget(stu);
                                  setResetPasswordVal('');
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 cursor-pointer"
                                title="Đổi mật khẩu mới cho học sinh"
                              >
                                <KeyRound className="w-3 h-3" />
                                Đặt pass
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleActive(stu)}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 cursor-pointer"
                                title={stu.active ? 'Khóa tài khoản' : 'Mở khóa tài khoản'}
                              >
                                {stu.active ? (
                                  <Lock className="w-3 h-3 text-amber-600" />
                                ) : (
                                  <Unlock className="w-3 h-3 text-emerald-600" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteStudent(stu)}
                                className="inline-flex items-center rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 p-1 text-rose-600 cursor-pointer"
                                title="Xóa học sinh"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: CLASS RESULTS & ANALYTICS */}
        {tab === 'results' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 outline-none"
                >
                  <option value="all">Tất cả lớp</option>
                  {classOptions.map((c) => (
                    <option key={c} value={c}>
                      Lớp {c}
                    </option>
                  ))}
                </select>

                <select
                  value={examFilter}
                  onChange={(e) => setExamFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 outline-none"
                >
                  <option value="all">Tất cả 4 đề</option>
                  {exams.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.code}
                    </option>
                  ))}
                </select>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Tìm học sinh..."
                    className="rounded-xl border border-slate-200 pl-8 pr-3 py-2 text-xs outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-1.5">
                  <div className="text-[10px] text-slate-500 font-semibold">HS tham gia</div>
                  <div className="text-sm font-extrabold text-slate-900">
                    {analytics.distinctStudents}
                  </div>
                </div>
                <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-1.5">
                  <div className="text-[10px] text-indigo-700 font-semibold">Điểm TB</div>
                  <div className="text-sm font-extrabold text-indigo-700">
                    {filteredAttempts.length > 0 ? formatScoreVi(analytics.avgScore) : '—'}
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-1.5">
                  <div className="text-[10px] text-emerald-700 font-semibold">Cao nhất</div>
                  <div className="text-sm font-extrabold text-emerald-700">
                    {analytics.maxScore !== null ? formatScoreVi(analytics.maxScore) : '—'}
                  </div>
                </div>
              </div>
            </div>

            {/* Top Wrong Questions */}
            {analytics.topWrong.length > 0 && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wide text-amber-800">
                  Các câu học sinh hay làm sai nhất (gợi ý ôn lại trên lớp)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {analytics.topWrong.map((w) => (
                    <div
                      key={`${w.examId}-${w.qId}`}
                      className="rounded-xl bg-white border border-amber-200/80 px-3 py-2 text-xs flex items-center justify-between gap-2"
                    >
                      <span className="font-medium text-slate-700 truncate">
                        {describeQuestion(w.examId, w.qId)}
                      </span>
                      <span className="font-bold text-rose-600 shrink-0">{w.count} lượt sai</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Attempts Table */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              {filteredAttempts.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  Chưa có học sinh nào nộp bài theo bộ lọc này.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold uppercase text-slate-500">
                        <th className="py-2.5 pr-3">Học sinh</th>
                        <th className="py-2.5 px-2">Đề / Chế độ</th>
                        <th className="py-2.5 px-2">Thời gian</th>
                        <th className="py-2.5 px-2">TN (7đ)</th>
                        <th className="py-2.5 px-2">TL (3đ)</th>
                        <th className="py-2.5 px-2">Tổng điểm</th>
                        <th className="py-2.5 pl-2 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredAttempts.map((att) => {
                        const ex = exams.find((e) => e.id === att.examId);
                        return (
                          <tr key={att.id} className="hover:bg-slate-50/80">
                            <td className="py-3 pr-3">
                              <div className="font-semibold text-slate-800">{att.studentName}</div>
                              <div className="text-[11px] text-slate-400">
                                {att.className ? `Lớp ${att.className} • ` : ''}
                                {att.studentUsername}
                              </div>
                            </td>
                            <td className="py-3 px-2 whitespace-nowrap">
                              <div className="font-semibold text-slate-800">
                                {ex?.code ?? att.examId}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                {att.mode === 'exam' ? 'Thi thử' : 'Luyện tập'} •{' '}
                                {formatDateTime(att.submittedAt)}
                              </div>
                            </td>
                            <td className="py-3 px-2 font-mono text-xs text-slate-600">
                              {formatDuration(att.elapsedSeconds)}
                            </td>
                            <td className="py-3 px-2 font-mono text-slate-700">
                              {formatScoreVi(att.autoGradedScore)}
                            </td>
                            <td className="py-3 px-2 font-mono text-slate-700">
                              {formatScoreVi(att.part4Score)}
                            </td>
                            <td className="py-3 px-2">
                              <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {formatScoreVi(att.totalScore)}/10
                              </span>
                            </td>
                            <td className="py-3 pl-2 text-right whitespace-nowrap space-x-1.5">
                              <button
                                type="button"
                                onClick={() => onReviewStudentAttempt(att)}
                                className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700 cursor-pointer"
                              >
                                <FileText className="w-3.5 h-3.5" />
                                Xem &amp; Chấm
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteAttempt(att.id)}
                                className="inline-flex items-center rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 p-1 text-rose-600 cursor-pointer"
                                title="Xóa bài làm"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: EXAMS PRESENTATION */}
        {tab === 'exams' &&
          (() => {
            const teachExam = exams.find((e) => e.id === teachExamId) ?? exams[0];
            if (!teachExam) return null;
            return (
              <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="teach-select-exam"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Chọn đề trình chiếu
                    </label>
                    <select
                      id="teach-select-exam"
                      value={teachExam.id}
                      onChange={(e) => setTeachExamId(e.target.value as ExamId)}
                      className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 cursor-pointer truncate"
                    >
                      {exams.map((ex) => (
                        <option key={ex.id} value={ex.id}>
                          {ex.code.replace('ĐỀ SỐ ', 'Đề số ')} · 22 câu (4 phần)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="teach-select-view"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Chế độ hiển thị
                    </label>
                    <select
                      id="teach-select-view"
                      value={teachViewMode}
                      onChange={(e) => setTeachViewMode(e.target.value as WorkspaceViewMode)}
                      className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 cursor-pointer truncate"
                    >
                      <option value="single">Từng câu (trình chiếu từng bài)</option>
                      <option value="all">Cả đề 22 câu (cuộn danh sách)</option>
                    </select>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-lg bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
                      {teachExam.code}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{teachExam.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {teachExam.topics.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-white border border-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenTeachingExam(teachExam.id, teachViewMode)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-5 py-2.5 shadow-xs cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  Mở đề trình chiếu &amp; đáp án
                </button>
              </div>
            );
          })()}
      </main>

      {/* Reset Student Password Modal */}
      {resetTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          onClick={() => setResetTarget(null)}
        >
          <form
            onSubmit={handleConfirmResetPassword}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4"
          >
            <h3 className="font-bold text-slate-900">
              Đặt lại mật khẩu cho {resetTarget.fullName}
            </h3>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Mật khẩu mới (tối thiểu 4 ký tự)
              </label>
              <input
                type="text"
                required
                minLength={4}
                value={resetPasswordVal}
                onChange={(e) => setResetPasswordVal(e.target.value)}
                placeholder="Nhập mật khẩu mới..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono outline-none focus:border-indigo-500"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setResetTarget(null)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-xs font-bold cursor-pointer"
              >
                Lưu mật khẩu
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
