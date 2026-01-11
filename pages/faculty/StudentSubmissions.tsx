import React, { useState, useEffect } from 'react';
import { User, Submission } from '../../types';
import { api } from '../../src/api'; // Changed from mockApiService
import { FileText, Download, CheckCircle, Search, Edit3, Loader2, X, Sparkles } from 'lucide-react';

const StudentSubmissions: React.FC<{ user: User }> = ({ user }) => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [gradingSub, setGradingSub] = useState<Submission | null>(null);
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadSubmissions = async () => {
    setLoading(true);
    try {
      const data = await api.getSubmissions();
      setSubmissions(data);
    } catch (error) {
      console.error("Failed to load submissions:", error);
    }
    setLoading(false);
  };

  useEffect(() => { loadSubmissions(); }, []);

  const handleGrade = async () => {
    if (!gradingSub) return;
    try {
      await api.gradeSubmission(gradingSub.id, {
        grade: parseInt(grade),
        feedback,
        status: 'graded'
      });
      setGradingSub(null);
      setGrade('');
      setFeedback('');
      loadSubmissions();
    } catch (error) {
      console.error("Failed to grade submission:", error);
      alert("Failed to grade submission.");
    }
  };

  if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Academic Review</h1>
        <p className="text-slate-500 mt-2 font-medium">Verify learner artifacts and provide instructional feedback.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {submissions.map(sub => (
          <div key={sub.id} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[3rem] p-8 shadow-sm hover:shadow-2xl transition-all relative overflow-hidden">
            {sub.status === 'graded' && (
              <div className="absolute top-0 right-0 p-6">
                <CheckCircle className="text-emerald-500" />
              </div>
            )}
            <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mb-6">
              <FileText size={28} />
            </div>
            <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 mb-1">{sub.studentName}</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Received: {sub.submittedAt}</p>
            
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl mb-8">
               <p className="text-xs font-bold text-slate-600 dark:text-slate-300 truncate">
                 {sub.fileName}
               </p>
            </div>

            <div className="flex gap-2">
              <a 
                href={sub.fileData} 
                download={sub.fileName}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest"
              >
                <Download size={14} /> Download
              </a>
              <button 
                onClick={() => {
                  setGradingSub(sub);
                  setGrade(sub.grade?.toString() || '');
                  setFeedback(sub.feedback || '');
                }}
                className="px-4 py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition-colors"
              >
                <Edit3 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {gradingSub && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
           <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[3rem] p-10 shadow-2xl animate-in slide-in-from-bottom-6">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black uppercase tracking-tighter">Grading Panel</h3>
                <button onClick={() => setGradingSub(null)}><X/></button>
              </div>
              <div className="space-y-6">
                <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Score (0-100)</label>
                   <input 
                    type="number" 
                    className="w-full px-6 py-4 bg-slate-100 dark:bg-slate-800 rounded-2xl outline-none font-black text-lg"
                    value={grade}
                    onChange={e => setGrade(e.target.value)}
                   />
                </div>
                <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Feedback / Comments</label>
                   <textarea 
                    rows={4}
                    className="w-full px-6 py-4 bg-slate-100 dark:bg-slate-800 rounded-2xl outline-none font-medium text-sm resize-none"
                    placeholder="Provide constructive advice..."
                    value={feedback}
                    onChange={e => setFeedback(e.target.value)}
                   />
                </div>
                <button 
                  onClick={handleGrade}
                  className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl uppercase tracking-widest text-xs shadow-xl"
                >
                  Post Grade
                </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default StudentSubmissions;