import {
  GraduationCap,
  Target,
  Bot,
  Lightbulb,
  Trophy,
  Calendar
} from 'lucide-react';

export default function Coach() {
  const approach = [
    { icon: Target, text: 'Hands-on, project-based learning' },
    { icon: Bot, text: 'AI-assisted development (vibe coding) for faster iteration' },
    { icon: Lightbulb, text: 'Focus on problem-solving over syntax memorization' },
    { icon: Trophy, text: 'Real competition submissions with real stakes' },
    { icon: Calendar, text: 'Weekly progress and accountability' },
  ];

  return (
    <section id="coach" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-emerald-600 font-medium mb-2">Your Guide</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Meet Your Coach
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Coach info */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
            <div className="flex flex-col sm:flex-row items-start gap-6 mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
                JS
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Jun Son</h3>
                <p className="text-emerald-600 font-medium">Business & Technology Coach</p>
                <div className="flex items-center gap-2 text-slate-500 mt-2">
                  <GraduationCap className="w-4 h-4" />
                  <span className="text-sm">University of Utah Graduate Studies</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Jun Son is a business and technology coach with deep experience in edtech,
                product development, and emerging technologies. With a background that includes
                graduate studies at the University of Utah, where he studied health behavior
                research that inspires the BehaviorMaker project, Jun brings real-world
                entrepreneurship knowledge to student coaching.
              </p>
              <p>
                Jun currently coaches multiple student teams competing in national competitions
                including the Congressional App Challenge and Conrad Challenge. He believes in
                teaching students not just how to code, but how to <strong>think like product builders</strong>: identifying
                real problems, understanding users, and creating solutions that matter.
              </p>
            </div>
          </div>

          {/* Coaching approach */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-8 text-white">
              <h4 className="font-bold text-xl mb-6">Coaching Approach</h4>
              <div className="space-y-4">
                {approach.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <p className="text-emerald-50">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 bg-white rounded-xl p-6 border border-slate-200">
              <p className="text-slate-600 text-center italic">
                "I believe students learn best by building real things for real audiences.
                The Congressional App Challenge provides that opportunity."
              </p>
              <p className="text-slate-400 text-center mt-2 text-sm">- Jun Son</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
