import { Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white">
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Join BehaviorMaker?
          </h2>
          <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
            If you have a motivated 7th grader who's interested in building a real app
            and competing in the Congressional App Challenge, let's talk.
          </p>
          <a
            href="mailto:jun@example.com"
            className="inline-flex items-center gap-2 bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-slate-100 transition-colors shadow-lg"
          >
            <Mail className="w-5 h-5" />
            <span>Get in Touch</span>
          </a>
        </div>
      </div>

      {/* Footer content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-slate-400 text-sm">
              © 2025 Jun Son. All rights reserved.
            </p>
            <p className="text-slate-500 text-xs mt-1">
              Preparing the next generation of app developers for the Congressional App Challenge
            </p>
          </div>

          <div className="flex items-center gap-6">
            <nav className="flex items-center gap-6 text-sm text-slate-400">
              <a href="#current-teams" className="hover:text-white transition-colors">Teams</a>
              <a href="#behaviormaker" className="hover:text-white transition-colors">BehaviorMaker</a>
              <a href="#journey" className="hover:text-white transition-colors">Journey</a>
              <a href="#coach" className="hover:text-white transition-colors">Coach</a>
            </nav>

            <button
              onClick={scrollToTop}
              className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
