import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const icons = {
  home: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  ),
  news: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  ),
  book: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  ),
  reflection: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
    </svg>
  ),
};

const labels = {
  home: '首页',
  news: '新闻',
  reading: '阅读',
  reflection: '复盘',
};

export default function TabBar() {
  const { state } = useApp();

  const tabs = [
    { path: '/', key: 'home' },
    { path: '/news', key: 'news' },
    { path: '/reading', key: 'book' },
    { path: '/reflection', key: 'reflection' },
  ];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-50 ${state.isNightMode ? 'bg-night-card border-night-bg' : 'bg-white border-warm-100'}`}
      style={{ maxWidth: '448px', margin: '0 auto' }}>
      <div className="flex justify-around items-center h-16 px-4">
        {tabs.map(({ path, key }) => (
          <NavLink
            key={key}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 ${
                isActive
                  ? state.isNightMode
                    ? 'text-warm-400'
                    : 'text-warm-500'
                  : state.isNightMode
                  ? 'text-night-text/60'
                  : 'text-warm-600/50'
              }`
            }
          >
            {icons[key]}
            <span className="text-xs font-medium">{labels[key]}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
