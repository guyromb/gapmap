import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">GapMap</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop spending 10+ hours weekly manually diagnosing individual stu</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of K-8 public school teachers in Title I schools managing classrooms with high academic variance and post-pandemic learning loss who close learning gaps efficiently without burning out</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ K-8 public school teachers in Title I schools managing classrooms with high academic variance and post-pandemic learning loss</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Spending 10+ hours weekly manually diagnosing individual student gaps through informal assessments</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">AI Work Sample Analyzer (OpenAI Vision API processes photos of handwritten work/worksheets to identify specific errors and misconceptions against Common Core standards)</h3><p className="text-slate-400 text-sm">Streamline your workflow with ai work sample analyzer (openai vision api processes photos of handwritten work/worksheets to identify specific errors and misconceptions against common core standards).</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Interactive Gap Heatmap (D3.js visualization showing student mastery as color-coded grid by specific standard vs grade-level expectations)</h3><p className="text-slate-400 text-sm">Streamline your workflow with interactive gap heatmap (d3.js visualization showing student mastery as color-coded grid by specific standard vs grade-level expectations).</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Micro-Skill Remediation Engine (RAG-based system matching identified gaps to specific 5-minute video tutorials, printable worksheets, and manipulative recommendations)</h3><p className="text-slate-400 text-sm">Streamline your workflow with micro-skill remediation engine (rag-based system matching identified gaps to specific 5-minute video tutorials, printable worksheets, and manipulative recommendations).</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">GapMap</h2><p className="text-slate-300 mb-6">AI-powered academic triage tool that analyzes photos of student work to instantly visualize specific skill gaps against </p></div></section>
    </main>
  );
}
