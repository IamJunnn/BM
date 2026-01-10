import { useState } from 'react';
import {
  Sparkles,
  Timer,
  Dumbbell,
  Trophy,
  Users,
  TrendingUp,
  MessageCircle,
  Zap,
  Target,
  BookOpen,
  Heart,
  CheckCircle,
  ChevronDown
} from 'lucide-react';

export default function BehaviorMaker() {
  const [showResearch, setShowResearch] = useState(false);
  const [showWhy, setShowWhy] = useState(false);

  const features = [
    { icon: Timer, label: 'Smart Sedentary Detection', description: 'Customizable timers that know when you\'ve been sitting too long' },
    { icon: MessageCircle, label: '3 Intervention Types', description: 'Motivational quotes, indirect nudges, and direct commands (research-backed)' },
    { icon: Dumbbell, label: 'Exercise Library', description: 'Pushups, squats, stretches, and more quick exercises' },
    { icon: Sparkles, label: 'Points System', description: 'Earn points for every completed exercise' },
    { icon: TrendingUp, label: 'Streak Tracking', description: 'Build daily consistency with streak rewards' },
    { icon: Users, label: 'Friend Leaderboards', description: 'Compete with friends in private groups' },
  ];

  const whyThisProject = [
    { icon: BookOpen, text: 'Based on real academic research: students learn to reference studies' },
    { icon: Heart, text: 'Addresses a genuine public health problem' },
    { icon: Target, text: 'Personally relevant to students (they sit too much!)' },
    { icon: Users, text: 'Social features make it engaging to build' },
    { icon: Zap, text: 'Technical scope is achievable in 10 months with AI-assisted coding' },
  ];

  return (
    <section id="behaviormaker" className="py-20 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-6 shadow-lg">
            <Sparkles className="w-4 h-4" />
            <span>NEW TEAM FORMING</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
            New Opportunity: BehaviorMaker
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            A 10-month medical-themed app project for the 2025-2026 Congressional App Challenge
          </p>
        </div>

        {/* Main content card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-emerald-200 overflow-hidden">
          {/* App header */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-10 text-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-3xl font-bold mb-2">BehaviorMaker</h3>
                <p className="text-emerald-100 text-lg">"Move More. Sit Less. Compete Together."</p>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Heart className="w-5 h-5" />
                <span className="font-medium">Health / Medical</span>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-6">
            {/* Research Foundation - Collapsible */}
            <div className="bg-emerald-50 rounded-xl border border-emerald-200 overflow-hidden">
              <button
                onClick={() => setShowResearch(!showResearch)}
                className="w-full flex items-center justify-between p-4 hover:bg-emerald-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-bold text-emerald-900 text-lg">The Research Foundation</h4>
                </div>
                <ChevronDown className={`w-5 h-5 text-emerald-600 transition-transform ${showResearch ? 'rotate-180' : ''}`} />
              </button>
              {showResearch && (
                <div className="px-4 pb-4">
                  <p className="text-emerald-800 pl-14">
                    This project is inspired by university research on sedentary behavior interventions.
                    Studies show that strategic interruptions using different message types (motivational quotes,
                    indirect nudges, and direct commands) can effectively break sedentary patterns and promote movement.
                  </p>
                </div>
              )}
            </div>

            {/* Problem & Solution */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-slate-900 text-lg mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-sm font-bold">!</span>
                  </span>
                  The Problem
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Sedentary lifestyle is a silent epidemic affecting everyone from office workers to students.
                  Research shows prolonged sitting increases risk of heart disease, diabetes, and mental health issues.
                  Despite knowing the risks, people struggle to break the habit of sitting for hours.
                  This is especially critical for students who spend hours in class, doing homework, and on screens.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                  </span>
                  The Solution
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  BehaviorMaker is a social fitness accountability app that interrupts sedentary behavior
                  with smart, research-backed interventions. Users complete quick exercises, earn points,
                  build streaks, and compete with friends on leaderboards. The app uses three types of messages
                  to prompt users to move: motivational quotes, indirect nudges, and direct commands.
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h4 className="font-bold text-slate-900 text-xl mb-6 text-center">Key Features Your Child Will Build</h4>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="bg-slate-50 rounded-xl p-4 border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <feature.icon className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-900 text-sm mb-1">{feature.label}</h5>
                        <p className="text-slate-500 text-xs">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why This Project - Collapsible */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200 overflow-hidden">
              <button
                onClick={() => setShowWhy(!showWhy)}
                className="w-full flex items-center justify-between p-4 hover:bg-slate-200/50 transition-colors"
              >
                <h4 className="font-bold text-slate-900 text-lg">Why This Project?</h4>
                <ChevronDown className={`w-5 h-5 text-slate-600 transition-transform ${showWhy ? 'rotate-180' : ''}`} />
              </button>
              {showWhy && (
                <div className="px-4 pb-4 space-y-3">
                  {whyThisProject.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-white" />
                      </div>
                      <p className="text-slate-700">{item.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Team Opportunity */}
            <div className="bg-emerald-500 rounded-xl p-8 text-white">
              <h4 className="font-bold text-2xl mb-6 text-center">The Opportunity</h4>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-emerald-200 text-sm font-medium mb-1">WHO</div>
                  <div className="font-semibold">Two motivated 7th grade students</div>
                </div>
                <div>
                  <div className="text-emerald-200 text-sm font-medium mb-1">WHAT</div>
                  <div className="font-semibold">Build BehaviorMaker from scratch</div>
                </div>
                <div>
                  <div className="text-emerald-200 text-sm font-medium mb-1">WHEN</div>
                  <div className="font-semibold">10 months through November 2025</div>
                </div>
                <div>
                  <div className="text-emerald-200 text-sm font-medium mb-1">HOW</div>
                  <div className="font-semibold">Weekly coaching with vibe coding</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
