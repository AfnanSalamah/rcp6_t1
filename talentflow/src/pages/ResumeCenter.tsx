import { useState } from 'react';
import { Upload, FileText, Brain, CheckCircle, Star } from 'lucide-react';
import { resumes } from '../data/mockData';
import { Card, CardContent, CardHeader } from '../components/ui/Card';

export default function ResumeCenter() {
  const [dragging, setDragging] = useState(false);
  const [selected, setSelected] = useState<typeof resumes[0] | null>(resumes[0]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Resume Center</h1>
        <p className="text-slate-500 text-sm mt-1">Upload, analyze and manage candidate resumes with AI</p>
      </div>

      {/* Upload Zone */}
      <Card>
        <CardContent className="py-8">
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); }}
            className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer ${dragging ? 'border-blue-400 bg-blue-50' : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'}`}
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #BDD8E9, #7BBDE8)' }}>
                <Upload size={28} className="text-blue-700" />
              </div>
            </div>
            <p className="text-slate-700 font-semibold text-lg">Drag & Drop Resume Here</p>
            <p className="text-slate-400 text-sm mt-1">Supports PDF and DOCX formats</p>
            <div className="flex gap-3 justify-center mt-4">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium"
                style={{ background: 'linear-gradient(135deg, #0A4174, #4E8EA2)' }}>
                <FileText size={14} /> Upload PDF
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-700 text-sm font-medium border border-slate-200 hover:bg-slate-50">
                <FileText size={14} /> Upload DOCX
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Resume List */}
        <div className="space-y-3">
          <h2 className="font-semibold text-slate-700">Uploaded Resumes ({resumes.length})</h2>
          {resumes.map(r => (
            <div key={r.id}
              onClick={() => setSelected(r)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${selected?.id === r.id ? 'border-blue-300 bg-blue-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-red-50 rounded-xl">
                  <FileText size={16} className="text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{r.candidateName}</p>
                  <p className="text-xs text-slate-400 truncate">{r.fileName}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-400">Uploaded {r.uploadDate}</span>
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-medium">
                      {r.matchScore}% match
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Resume Analysis Panel */}
        {selected && (
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-700">AI Analysis — {selected.candidateName}</h2>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-white text-sm"
                style={{ background: 'linear-gradient(135deg, #0A4174, #4E8EA2)' }}>
                <Brain size={14} />
                AI Powered
              </div>
            </div>

            {/* Match Score */}
            <Card>
              <CardContent className="py-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-slate-700">Candidate Match Score</p>
                    <p className="text-xs text-slate-400">Based on active job roles</p>
                  </div>
                  <div className="text-3xl font-bold" style={{ color: '#0A4174' }}>{selected.matchScore}%</div>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all"
                    style={{ width: `${selected.matchScore}%`, background: 'linear-gradient(90deg, #7BBDE8, #0A4174)' }} />
                </div>
              </CardContent>
            </Card>

            {/* AI Summary */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Brain size={16} className="text-blue-600" />
                  <h3 className="font-semibold text-slate-800">AI Resume Summary</h3>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 leading-relaxed">{selected.aiSummary}</p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              {/* Extracted Skills */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-slate-800 text-sm">Extracted Skills</h3>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {selected.extractedSkills.map(s => (
                      <span key={s} className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">{s}</span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Experience Level */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-slate-800 text-sm">Experience Level</h3>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-amber-400 fill-amber-400" />
                    <span className="font-semibold text-slate-800">{selected.experienceLevel}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Suggested Roles */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-600" />
                  <h3 className="font-semibold text-slate-800">Suggested Roles</h3>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {selected.suggestedRoles.map(r => (
                    <span key={r} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium border border-emerald-100">{r}</span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
