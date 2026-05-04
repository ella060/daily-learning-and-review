import { useApp } from '../context/AppContext';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return { text: '早安', icon: '☀️' };
  if (hour >= 12 && hour < 18) return { text: '午安', icon: '🌤️' };
  if (hour >= 18 && hour < 22) return { text: '晚安', icon: '🌙' };
  return { text: '夜深了', icon: '🌃' };
}

function formatDate() {
  const now = new Date();
  const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
  return now.toLocaleDateString('zh-CN', options);
}

export default function GreetingCard() {
  const { state } = useApp();
  const greeting = getGreeting();

  return (
    <div className={`rounded-2xl p-6 mb-6 ${state.isNightMode ? 'bg-night-card' : 'bg-white'}`}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className={`text-2xl font-serif font-semibold ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
            {greeting.text}
          </h1>
          <p className={`text-sm mt-1 ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
            {formatDate()}
          </p>
        </div>
        <button
          onClick={() => document.body.classList.toggle('night-mode')}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
            state.isNightMode
              ? 'bg-night-bg text-warm-400 hover:bg-warm-700/30'
              : 'bg-warm-100 text-warm-500 hover:bg-warm-200'
          }`}
          aria-label="切换夜间模式"
        >
          {state.isNightMode ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
