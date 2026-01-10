import { Rocket, Users, Trophy } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-emerald-400 font-medium tracking-wide uppercase text-sm">
              Congressional App Challenge Coaching
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Building Tomorrow's{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                App Developers
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              A 10-month coaching program preparing student teams for the Congressional App Challenge
            </p>
            <div className="pt-2">
              <p className="text-slate-400">
                Coach: <span className="text-white font-semibold">Jun Son</span>
              </p>
              <p className="text-slate-400 italic">
                "Guiding students from idea to national competition"
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#current-teams"
                className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-100 transition-colors text-center"
              >
                See Current Teams
              </a>
              <a
                href="#behaviormaker"
                className="px-6 py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 transition-colors text-center flex items-center justify-center gap-2"
              >
                <span>New Opportunity: BehaviorMaker</span>
                <Rocket className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="hidden md:grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
                <Rocket className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Real Apps</h3>
              <p className="text-slate-400 text-sm">Students build production-ready applications from scratch</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 mt-8">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Team-Based</h3>
              <p className="text-slate-400 text-sm">Collaborative learning with peer support</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mb-4">
                <Trophy className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">National Competition</h3>
              <p className="text-slate-400 text-sm">Submit to the Congressional App Challenge</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 mt-8">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">AI-Assisted</h3>
              <p className="text-slate-400 text-sm">Modern vibe coding with AI tools</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
