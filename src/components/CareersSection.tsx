import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  DollarSign, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  X, 
  Send,
  Building2,
  Users
} from 'lucide-react';
import { JobOpening } from '../types';

export const CareersSection: React.FC = () => {
  const { jobOpenings, submitJobApplication, showToast } = useApp() as any;
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [education, setEducation] = useState('');
  const [experienceYears, setExperienceYears] = useState('1-3 Years');
  const [resumeSummary, setResumeSummary] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedDept, setSelectedDept] = useState<string>('all');

  const departments = ['all', 'Engineering & Tech', 'Logistics & Supply Chain', 'Corporate Strategy', 'Merchant Operations'];

  const filteredCareers = (jobOpenings || []).filter((c: JobOpening) => selectedDept === 'all' || c.department === selectedDept);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantPhone || !applicantEmail) {
      if (showToast) showToast('Please fill all mandatory fields', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      if (submitJobApplication && selectedJob) {
        submitJobApplication({
          jobId: selectedJob.id,
          jobTitle: selectedJob.title,
          applicantName,
          email: applicantEmail,
          phone: applicantPhone,
          education: education || 'Graduation / Relevant Degree',
          experienceYears,
          resumeSummary: resumeSummary || 'Available on request',
          message
        });
      }
      setIsSubmitting(false);
      setSelectedJob(null);
      setApplicantName('');
      setApplicantPhone('');
      setApplicantEmail('');
      setEducation('');
      setResumeSummary('');
      setMessage('');
    }, 600);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="careers-section">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Join Our Team</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
            CAREERS AT TR GROUPS & EATOHUB
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            Build high-scale software, operate multi-node logistics grids, and expand consumer access across Delhi NCR.
          </p>
        </div>

        {/* Dept Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedDept === dept
                  ? 'bg-[#d4af37] text-[#0a0a0a] shadow-md font-bold'
                  : 'bg-[#111111] text-[#888888] hover:text-white border border-white/5'
              }`}
            >
              {dept === 'all' ? 'All Roles' : dept}
            </button>
          ))}
        </div>

        {/* Job Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCareers.map((job: JobOpening) => (
            <div
              key={job.id}
              onClick={() => setSelectedJob(job)}
              id={`job-card-${job.id}`}
              className="p-6 rounded-3xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 shadow-xl transition-all flex flex-col justify-between cursor-pointer group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#d4af37] bg-[#0a0a0a] px-2 py-0.5 rounded border border-white/5">
                    {job.department}
                  </span>
                  <span className="text-[10px] font-bold text-[#d4af37] bg-[#d4af37]/10 px-2 py-0.5 rounded border border-[#d4af37]/20">
                    {job.type}
                  </span>
                </div>

                <h3 className="text-lg font-heading font-bold text-white group-hover:text-[#d4af37] transition-colors">
                  {job.title}
                </h3>

                <p className="text-xs text-[#888888] line-clamp-2 leading-relaxed">
                  {job.description}
                </p>

                <div className="space-y-1 text-[11px] text-[#888888] pt-2 border-t border-white/5">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#666666]" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-[#666666]" />
                    <span>Experience: {job.experience}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-[#d4af37] group-hover:text-[#e2c25d]">
                <span>View Job Details & Apply</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Job Detail & Application Modal */}
        {selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0a0a]/85 backdrop-blur-md animate-fadeIn">
            <div className="relative w-full max-w-xl bg-[#111111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setSelectedJob(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#0a0a0a] text-[#888888] hover:text-white border border-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase font-bold text-[#d4af37]">{selectedJob.department}</span>
                <h3 className="text-2xl font-heading font-black text-white">{selectedJob.title}</h3>
                <p className="text-xs text-[#888888] flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#d4af37]" /> {selectedJob.location} • {selectedJob.type}
                </p>
                <p className="text-xs sm:text-sm text-[#cccccc] leading-relaxed pt-2">
                  {selectedJob.description}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Key Requirements & Skills:</h4>
                <div className="space-y-1.5 text-xs text-[#cccccc]">
                  {selectedJob.requirements.map((req, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Apply Form */}
              <form onSubmit={handleApply} className="p-4 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Submit Your Candidacy:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    className="bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    className="bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                  <input
                    type="text"
                    placeholder="Education (e.g. BBA / B.Tech)"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
                <input
                  type="url"
                  placeholder="LinkedIn / Portfolio / Resume URL"
                  value={resumeSummary}
                  onChange={(e) => setResumeSummary(e.target.value)}
                  className="w-full bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Submitting Application...' : 'Send Application to Hiring Team'}</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
