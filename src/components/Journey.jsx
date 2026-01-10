import {
  Search,
  Palette,
  Code,
  Users,
  Rocket,
  Lightbulb,
  UserSearch,
  Bot,
  Layout,
  Presentation,
  ClipboardList,
  Megaphone
} from 'lucide-react';

export default function Journey() {
  const phases = [
    {
      months: '1',
      name: 'Discovery',
      color: 'bg-blue-500',
      icon: Search,
      focus: 'Research, problem validation, user interviews, study the academic research behind sedentary interventions',
      deliverables: 'Research summary, user interview findings, feature wishlist',
    },
    {
      months: '2',
      name: 'Outreach',
      color: 'bg-pink-500',
      icon: Megaphone,
      focus: 'Building awareness, connecting with potential users, surveys, gathering feedback, community engagement',
      deliverables: 'User feedback summary, early adopter list, refined problem statement',
    },
    {
      months: '3-4',
      name: 'Design',
      color: 'bg-purple-500',
      icon: Palette,
      focus: 'UX/UI design, wireframing, feature prioritization, technical planning',
      deliverables: 'App wireframes, design mockups, feature specification',
    },
    {
      months: '5-6',
      name: 'Build Core',
      color: 'bg-amber-500',
      icon: Code,
      focus: 'Core functionality: timer, notifications, exercise logging, points system',
      deliverables: 'Working prototype with core features',
    },
    {
      months: '7-8',
      name: 'Build Social',
      color: 'bg-emerald-500',
      icon: Users,
      focus: 'Social features: friend connections, leaderboards, streaks',
      deliverables: 'Full app with social features',
    },
    {
      months: '9-10',
      name: 'Polish & Ship',
      color: 'bg-rose-500',
      icon: Rocket,
      focus: 'Testing, bug fixes, submission video, pitch preparation',
      deliverables: 'Final app, submission video, Congressional App Challenge entry',
    },
  ];

  const learnings = [
    { icon: Lightbulb, title: 'Product Thinking', description: 'Identifying real problems and designing solutions' },
    { icon: UserSearch, title: 'User Research', description: 'Interviewing potential users and validating ideas' },
    { icon: Bot, title: 'AI-Assisted Coding', description: 'Using modern tools to build real software (vibe coding)' },
    { icon: Layout, title: 'UX/UI Design', description: 'Creating intuitive, user-friendly interfaces' },
    { icon: ClipboardList, title: 'Project Management', description: 'Working with deadlines and milestones' },
    { icon: Presentation, title: 'Pitching Skills', description: 'Telling a compelling story about their work' },
  ];

  return (
    <section id="journey" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-emerald-600 font-medium mb-2">The Process</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            From Idea to National Competition
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A structured 10-month path to building a real app
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-slate-200 rounded-full"></div>

          <div className="space-y-8 lg:space-y-0">
            {phases.map((phase, index) => (
              <div key={index} className={`lg:flex lg:items-center ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                {/* Content */}
                <div className={`lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                  <div className={`bg-slate-50 rounded-xl p-6 border border-slate-200 ${index % 2 === 0 ? 'lg:ml-auto' : ''} max-w-md`}>
                    <div className={`inline-flex items-center gap-2 ${phase.color} text-white px-3 py-1 rounded-full text-sm font-medium mb-3`}>
                      <phase.icon className="w-4 h-4" />
                      <span>Months {phase.months}</span>
                    </div>
                    <h3 className="font-bold text-xl text-slate-900 mb-2">{phase.name}</h3>
                    <p className="text-slate-600 text-sm mb-3">{phase.focus}</p>
                    <div className="bg-white rounded-lg p-3 border border-slate-200">
                      <p className="text-xs text-slate-500 font-medium mb-1">Deliverables</p>
                      <p className="text-sm text-slate-700">{phase.deliverables}</p>
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden lg:flex lg:w-2/12 justify-center">
                  <div className={`w-12 h-12 ${phase.color} rounded-full flex items-center justify-center shadow-lg z-10`}>
                    <phase.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Spacer for alignment */}
                <div className="hidden lg:block lg:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* What Students Will Learn */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-10">
            What Students Will Learn
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {learnings.map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-slate-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
