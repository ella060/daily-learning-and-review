import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { dailyQuotes, wordApps } from '../data/content';
import GreetingCard from '../components/GreetingCard';
import FeatureCard from '../components/FeatureCard';

const icons = {
  words: (
    <svg className="w-6 h-6 text-warm-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
    </svg>
  ),
  news: (
    <svg className="w-6 h-6 text-warm-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  ),
  reading: (
    <svg className="w-6 h-6 text-warm-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  ),
  reflection: (
    <svg className="w-6 h-6 text-warm-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
    </svg>
  ),
};

export default function Home() {
  const { state, dispatch } = useApp();
  const [showAppSelector, setShowAppSelector] = useState(false);

  const todayReflection = state.completedReflections.find(
    (r) => r.date === new Date().toISOString().split('T')[0]
  );

  const randomQuote = dailyQuotes[new Date().getDay() % dailyQuotes.length];

  const currentApp = wordApps.find((a) => a.name === state.selectedWordApp) || wordApps[0];

  const handleWordReview = () => {
    const app = wordApps.find((a) => a.name === state.selectedWordApp);
    if (app) {
      window.location.href = app.url;
      dispatch({ type: 'ADD_WORD_REVIEW', payload: state.selectedWordApp });
    }
  };

  const handleSelectApp = (appName) => {
    dispatch({ type: 'SET_WORD_APP', payload: appName });
    setShowAppSelector(false);
  };

  return (
    <div className="px-4 pt-6 pb-4 page-enter">
      <GreetingCard />

      {/* Daily Quote */}
      <div className={`rounded-xl p-4 mb-6 ${state.isNightMode ? 'bg-night-card' : 'bg-warm-100'}`}>
        <p className={`font-serif text-sm leading-relaxed italic ${state.isNightMode ? 'text-night-text/80' : 'text-warm-700'}`}>
          "{randomQuote}"
        </p>
      </div>

      {/* Word Review - Simplified */}
      <button
        onClick={handleWordReview}
        className={`w-full rounded-xl p-4 mb-6 text-left transition-all duration-200 card-hover ${
          state.isNightMode ? 'bg-night-card' : 'bg-white'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              state.isNightMode ? 'bg-warm-400/20' : 'bg-warm-100'
            }`}>
              {icons.words}
            </div>
            <div>
              <h3 className={`font-semibold ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
                {state.selectedWordApp}
              </h3>
              <p className={`text-sm ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
                点击开始今日单词复习
              </p>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowAppSelector(!showAppSelector);
            }}
            className={`p-2 rounded-lg ${state.isNightMode ? 'hover:bg-warm-400/20' : 'hover:bg-warm-100'}`}
          >
            <svg className="w-5 h-5 text-warm-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </button>

      {/* App Selector Dropdown */}
      {showAppSelector && (
        <div className={`rounded-xl p-2 mb-6 ${state.isNightMode ? 'bg-night-card' : 'bg-white'} shadow-lg`}>
          <p className={`text-xs px-3 py-2 ${state.isNightMode ? 'text-night-text/50' : 'text-warm-600/50'}`}>
            选择背单词应用
          </p>
          {wordApps.map((app) => (
            <button
              key={app.id}
              onClick={() => handleSelectApp(app.name)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                state.selectedWordApp === app.name
                  ? 'bg-warm-400/20'
                  : state.isNightMode
                  ? 'hover:bg-warm-400/10'
                  : 'hover:bg-warm-50'
              }`}
            >
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold ${
                state.selectedWordApp === app.name
                  ? 'bg-warm-400 text-white'
                  : state.isNightMode
                  ? 'bg-warm-400/20 text-warm-400'
                  : 'bg-warm-100 text-warm-600'
              }`}>
                {app.icon}
              </span>
              <span className={`font-medium ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
                {app.name}
              </span>
              {state.selectedWordApp === app.name && (
                <svg className="w-4 h-4 text-warm-400 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Feature Cards */}
      <div className="space-y-3">
        <FeatureCard
          icon={icons.news}
          title="AI 英文新闻"
          description="了解人工智能领域最新动态"
          path="/news"
        />
        <FeatureCard
          icon={icons.reading}
          title="睡前英文阅读"
          description="精选短篇故事，伴你入眠"
          path="/reading"
        />
        <FeatureCard
          icon={icons.reflection}
          title="每日英文复盘"
          description="用英文记录今天的思考"
          path="/reflection"
          stats={todayReflection ? '今日已完成' : null}
        />
      </div>
    </div>
  );
}