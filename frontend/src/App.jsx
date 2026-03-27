import React, { useState } from 'react';
import axios from 'axios';
import { Upload, Copy, Check, FileText, Send, Loader2 } from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    company: '',
    skills: '',
    jobDescription: '',
    resume: null,
  });
  const [loading, setLoading] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, resume: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setCoverLetter('');

    const data = new FormData();
    data.append('name', formData.name);
    data.append('role', formData.role);
    data.append('company', formData.company);
    data.append('skills', formData.skills);
    data.append('jobDescription', formData.jobDescription);
    if (formData.resume) {
      data.append('resume', formData.resume);
    }

    try {
      const response = await axios.post('http://localhost:5000/generate', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setCoverLetter(response.data.coverLetter);
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.details || err.response?.data?.error || 'Failed to generate cover letter. Make sure the backend is running.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen w-full bg-forest text-cream py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-cream-light tracking-tight sm:text-5xl mb-4">
            AI Cover Letter <span className="text-sage">Generator</span>
          </h1>
          <p className="text-lg text-sage/70">
            Craft high-quality, personalized cover letters in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-forest-light/30 backdrop-blur-xl border border-forest-light rounded-2xl p-6 shadow-2xl">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-cream">
              <FileText className="w-5 h-5 text-sage" />
              Candidate Details
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="John Doe"
                  className="w-full bg-forest-dark border border-forest-light rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-sage text-cream"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Target Role</label>
                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    required
                    placeholder="Full Stack Developer"
                    className="w-full bg-forest-dark border border-forest-light rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-sage text-cream"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    placeholder="Google"
                    className="w-full bg-forest-dark border border-forest-light rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-sage text-cream"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Key Skills (comma separated)</label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleInputChange}
                  placeholder="React, Node.js, TypeScript"
                  className="w-full bg-forest-dark border border-forest-light rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-sage text-cream"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Job Description</label>
                <textarea
                  name="jobDescription"
                  value={formData.jobDescription}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  placeholder="Paste the job description here..."
                  className="w-full bg-forest-dark border border-forest-light rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-sage text-cream resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Resume (PDF)</label>
                <div className="relative group">
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    required
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="w-full bg-forest-dark border-2 border-dashed border-forest-light rounded-lg py-4 flex flex-col items-center justify-center transition-colors group-hover:border-sage">
                    <Upload className="w-8 h-8 text-sage/50 mb-2 group-hover:text-sage" />
                    <span className="text-sm text-sage/70">
                      {formData.resume ? formData.resume.name : 'Click or drag PDF resume'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-sage hover:bg-sage/80 text-forest-dark font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Generate Cover Letter
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Result Section */}
          <div className="flex flex-col">
            <div className="flex-1 bg-forest-light/10 backdrop-blur-xl border border-forest-light/50 rounded-2xl p-6 shadow-2xl relative min-h-[400px]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2 text-cream">
                  <Check className="w-5 h-5 text-sage" />
                  Generated Letter
                </h2>
                {coverLetter && (
                  <button
                    onClick={copyToClipboard}
                    className="p-2 hover:bg-forest-light rounded-lg transition-colors text-sage/70 hover:text-cream flex items-center gap-2 text-sm"
                  >
                    {copied ? (
                      <><Check className="w-4 h-4 text-sage" /> Copied!</>
                    ) : (
                      <><Copy className="w-4 h-4" /> Copy</>
                    )}
                  </button>
                )}
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center h-[300px] text-sage/50 animate-pulse">
                  <Loader2 className="w-12 h-12 animate-spin mb-4" />
                  <p>Analyzing resume and job description...</p>
                </div>
              ) : error ? (
                <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-lg text-sm">
                  {error}
                </div>
              ) : coverLetter ? (
                <div className="prose prose-invert max-w-none text-cream/90 whitespace-pre-wrap text-sm sm:text-base leading-relaxed h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {coverLetter}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[300px] text-sage/20 border-2 border-dashed border-forest-light rounded-xl">
                  <Send className="w-12 h-12 mb-4" />
                  <p>Your AI-tailored letter will appear here.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0a2e24;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1a4a3e;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d4d9af;
        }
      `}</style>
    </div>
  );
}

export default App;
