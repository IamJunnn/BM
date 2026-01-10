import { Award, Users, Globe, Building2 } from 'lucide-react';

export default function AboutChallenge() {
  const stats = [
    { icon: Users, value: '10,000+', label: 'Students Annually' },
    { icon: Building2, value: '400+', label: 'Congressional Districts' },
    { icon: Award, value: '#1', label: 'Student Coding Competition' },
    { icon: Globe, value: 'Nationwide', label: 'Recognition' },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Award className="w-4 h-4" />
            <span>Official U.S. House of Representatives Competition</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            What is the Congressional App Challenge?
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            The most prestigious student coding competition in the United States
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-emerald-600 font-bold text-sm">1</span>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Create Original Apps</h3>
                <p className="text-slate-600">
                  Students create original apps that address real problems in their communities using any programming language.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-emerald-600 font-bold text-sm">2</span>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Congressional Recognition</h3>
                <p className="text-slate-600">
                  Winners are recognized by their Members of Congress and have their apps displayed in the U.S. Capitol.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-emerald-600 font-bold text-sm">3</span>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Nationwide Impact</h3>
                <p className="text-slate-600">
                  Over 10,000 students participate annually, making it the largest student coding competition in the U.S.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 text-center"
              >
                <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
