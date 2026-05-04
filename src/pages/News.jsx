import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { dailyNews } from '../data/content';

export default function News() {
  const { state } = useApp();
  const [showTranslation, setShowTranslation] = useState(false);
  const [expandedNews, setExpandedNews] = useState(null);

  const toggleNews = (id) => {
    setExpandedNews(expandedNews === id ? null : id);
  };

  return (
    <div className="px-4 pt-6 pb-4 page-enter">
      <div className="mb-6">
        <h1 className={`text-2xl font-serif font-semibold mb-1 ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
          AI 英文新闻
        </h1>
        <p className={`text-sm ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
          今日 {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Translation Toggle */}
      <button
        onClick={() => setShowTranslation(!showTranslation)}
        className={`w-full rounded-xl p-4 mb-6 text-left transition-colors ${
          state.isNightMode ? 'bg-night-card' : 'bg-white'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              state.isNightMode ? 'bg-warm-400/20' : 'bg-warm-400/20'
            }`}>
              <svg className="w-5 h-5 text-warm-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5-11.25L21 21M3 10.5h11.25M3 13.5h11.25" />
              </svg>
            </div>
            <div>
              <p className={`font-medium ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
                中英文对照
              </p>
              <p className={`text-xs ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
                {showTranslation ? '已开启' : '点击开启'}
              </p>
            </div>
          </div>
          <div className={`w-12 h-6 rounded-full transition-colors ${showTranslation ? 'bg-warm-400' : state.isNightMode ? 'bg-warm-700/50' : 'bg-warm-200'}`}>
            <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform mt-0.5 ${showTranslation ? 'translate-x-6' : 'translate-x-0.5'}`} />
          </div>
        </div>
      </button>

      {/* News List */}
      <div className="space-y-4">
        {dailyNews.map((news) => (
          <article
            key={news.id}
            className={`rounded-xl overflow-hidden transition-all duration-300 ${
              state.isNightMode ? 'bg-night-card' : 'bg-white'
            } ${expandedNews === news.id ? 'shadow-lg' : 'shadow-sm'}`}
          >
            <button
              onClick={() => toggleNews(news.id)}
              className="w-full text-left p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h2 className={`font-medium leading-snug mb-2 ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
                    {news.title}
                  </h2>
                  <div className={`flex items-center gap-3 text-xs ${state.isNightMode ? 'text-night-text/50' : 'text-warm-600/60'}`}>
                    <span>{news.source}</span>
                    <span className="w-1 h-1 rounded-full bg-current" />
                    <span>{news.readTime} read</span>
                  </div>
                </div>
                <svg
                  className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                    expandedNews === news.id ? 'rotate-180' : ''
                  } ${state.isNightMode ? 'text-night-text/50' : 'text-warm-400/60'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {expandedNews === news.id && (
              <div className={`px-5 pb-5 border-t ${state.isNightMode ? 'border-night-bg' : 'border-warm-100'}`}>
                <p className={`mt-4 text-sm leading-relaxed ${state.isNightMode ? 'text-night-text/80' : 'text-warm-700'}`}>
                  {news.summary}
                </p>
                {showTranslation && (
                  <div className={`mt-4 p-3 rounded-lg ${state.isNightMode ? 'bg-warm-400/10' : 'bg-warm-100'}`}>
                    <p className={`text-sm leading-relaxed ${state.isNightMode ? 'text-night-text/70' : 'text-warm-600/80'}`}>
                      {news.id === 1 && '最新模型可处理多达200,000个token，能够在单次对话中分析整本书籍。'}
                      {news.id === 2 && 'AlphaFold 3现在可以预测蛋白质如何与其他分子相互作用，加速药物发现。'}
                      {news.id === 3 && '新的宪法AI技术显示出减少有害输出的有希望的结果，同时保持了有用性。'}
                    </p>
                  </div>
                )}
                <button className={`mt-4 w-full py-3 rounded-xl text-sm font-medium transition-colors ${
                  state.isNightMode
                    ? 'bg-warm-400/20 text-warm-400 hover:bg-warm-400/30'
                    : 'bg-warm-400/20 text-warm-600 hover:bg-warm-400/30'
                }`}>
                  阅读原文
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
