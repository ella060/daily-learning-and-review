import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function FeatureCard({ icon, title, description, path, stats }) {
  const navigate = useNavigate();
  const { state } = useApp();

  return (
    <button
      onClick={() => navigate(path)}
      className={`w-full text-left rounded-xl p-5 transition-all duration-200 card-hover ${
        state.isNightMode ? 'bg-night-card' : 'bg-white'
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
            state.isNightMode ? 'bg-warm-400/10' : 'bg-warm-100'
          }`}
        >
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold mb-1 ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
            {title}
          </h3>
          <p className={`text-sm leading-relaxed ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
            {description}
          </p>
          {stats && (
            <p className={`text-xs mt-2 font-medium ${state.isNightMode ? 'text-warm-400' : 'text-warm-400'}`}>
              {stats}
            </p>
          )}
        </div>
        <svg
          className={`w-5 h-5 flex-shrink-0 ${state.isNightMode ? 'text-night-text/40' : 'text-warm-400/60'}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </div>
    </button>
  );
}
