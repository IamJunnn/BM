import { CheckCircle, MessageSquare, Brain, Clock, Target, Users, Sparkles, BarChart3, ExternalLink } from 'lucide-react';

const TeamCard = ({ team }) => {
  const accentColors = {
    expressly: {
      bg: 'bg-gradient-to-br from-violet-500 to-purple-600',
      light: 'bg-violet-100',
      text: 'text-violet-600',
      border: 'border-violet-200',
    },
    hocusfocus: {
      bg: 'bg-gradient-to-br from-amber-500 to-orange-600',
      light: 'bg-amber-100',
      text: 'text-amber-600',
      border: 'border-amber-200',
    },
  };

  const colors = accentColors[team.id];

  return (
    <div className={`bg-white rounded-2xl shadow-lg border ${colors.border} overflow-hidden`}>
      <div className={`${colors.bg} px-6 py-8 text-white`}>
        <h3 className="text-2xl font-bold mb-2">{team.name}</h3>
        <p className="text-white/90">{team.tagline}</p>
      </div>

      <div className="p-6 space-y-6">
        {team.badges && (
          <div className="flex flex-wrap gap-2">
            {team.badges.map((badge, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                <CheckCircle className="w-4 h-4" />
                {badge}
              </span>
            ))}
          </div>
        )}

        <div>
          <h4 className="font-semibold text-slate-900 mb-2">Problem</h4>
          <p className="text-slate-600 text-sm">{team.problem}</p>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 mb-2">Solution</h4>
          <p className="text-slate-600 text-sm">{team.solution}</p>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 mb-3">Key Features</h4>
          <div className="grid grid-cols-2 gap-2">
            {team.features.map((feature, index) => (
              <div
                key={index}
                className={`flex items-center gap-2 ${colors.light} ${colors.text} px-3 py-2 rounded-lg text-sm`}
              >
                <feature.icon className="w-4 h-4 flex-shrink-0" />
                <span>{feature.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className={`inline-flex items-center ${colors.light} ${colors.text} px-3 py-1 rounded-full text-sm font-medium`}>
            {team.theme}
          </span>
          {team.website && (
            <a
              href={team.website}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 ${colors.bg} text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity`}
            >
              Visit Website
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default function CurrentTeams() {
  const teams = [
    {
      id: 'expressly',
      name: 'Expressly',
      tagline: 'AI-Enhanced Picture Exchange Communication System',
      website: 'https://expressly.us',
      badges: ['Conrad Challenge - Applied', 'Congressional App Challenge - Applied'],
      problem: 'Millions of individuals with autism, speech delays, and communication challenges rely on Picture Exchange Communication Systems (PECS). Traditional PECS uses static picture cards with limited vocabulary.',
      solution: 'Expressly revolutionizes PECS by combining proven communication methods with AI technology. The platform generates contextual images instantly and builds intelligent sentences.',
      features: [
        { icon: Sparkles, label: 'AI-Generated Images' },
        { icon: MessageSquare, label: 'Smart Sentences' },
        { icon: Brain, label: 'Adaptive Learning' },
        { icon: BarChart3, label: 'Progress Analytics' },
      ],
      theme: 'Communication / Accessibility / Health',
    },
    {
      id: 'hocusfocus',
      name: 'HocusFocus',
      tagline: 'The App That Beats Procrastination',
      badges: [],
      problem: 'Middle and high school students face unprecedented distractions: social media, games, notifications. This makes focus nearly impossible. Procrastination leads to stress and poor grades.',
      solution: 'HocusFocus is an anti-procrastination app designed for middle and high schoolers. It combines focus timers, accountability systems, and reward mechanics to build productive habits.',
      features: [
        { icon: Clock, label: 'Focus Timers' },
        { icon: Target, label: 'Distraction Blocking' },
        { icon: Users, label: 'Accountability System' },
        { icon: Sparkles, label: 'Achievement Rewards' },
      ],
      theme: 'Productivity / Education',
    },
  ];

  return (
    <section id="current-teams" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-emerald-600 font-medium mb-2">Credibility</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Teams Currently in Competition
          </h2>
          <p className="text-lg text-slate-600">
            Students I'm coaching right now
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {teams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      </div>
    </section>
  );
}
