import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { bedtimeStories } from '../data/content';

export default function Reading() {
  const { state, dispatch } = useApp();
  const [selectedStory, setSelectedStory] = useState(null);
  const [showTranslation, setShowTranslation] = useState(false);

  const handleSelectStory = (story) => {
    setSelectedStory(story);
  };

  const handleBack = () => {
    setSelectedStory(null);
  };

  const progress = selectedStory
    ? state.readingProgress[selectedStory.id] || 0
    : 0;

  if (selectedStory) {
    const paragraphs = selectedStory.content.split('\n\n');

    return (
      <div className={`min-h-screen ${state.isNightMode ? 'bg-night-bg text-night-text' : 'bg-warm-50 text-warm-800'}`}>
        {/* Header */}
        <div className={`sticky top-0 z-10 px-4 py-4 ${state.isNightMode ? 'bg-night-bg' : 'bg-warm-50'}`}>
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                state.isNightMode ? 'bg-night-card hover:bg-warm-700/30' : 'bg-white hover:bg-warm-100'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <h2 className={`font-medium text-sm ${state.isNightMode ? 'text-night-text/80' : 'text-warm-600/80'}`}>
              {selectedStory.title}
            </h2>
            <button
              onClick={() => setShowTranslation(!showTranslation)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                showTranslation
                  ? 'bg-warm-400 text-white'
                  : state.isNightMode
                  ? 'bg-night-card text-night-text/70'
                  : 'bg-white text-warm-600/70'
              }`}
            >
              译文
            </button>
          </div>
          {/* Progress bar */}
          <div className={`mt-3 h-1 rounded-full ${state.isNightMode ? 'bg-night-card' : 'bg-warm-200'}`}>
            <div
              className="h-full rounded-full bg-warm-400 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <div className="mb-8">
            <h1 className="font-serif text-2xl font-semibold mb-2">{selectedStory.title}</h1>
            <p className={`text-sm ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
              {selectedStory.author} · {selectedStory.genre}
            </p>
          </div>

          <div className="space-y-6 font-serif leading-relaxed">
            {paragraphs.map((para, index) => (
              <p key={index} className={state.isNightMode ? 'text-night-text/90' : 'text-warm-800/90'}>
                {para}
              </p>
            ))}
          </div>

          {/* Translation overlay */}
          {showTranslation && (
            <div className={`mt-8 p-4 rounded-xl ${state.isNightMode ? 'bg-warm-400/10' : 'bg-warm-100'}`}>
              <p className={`text-sm leading-relaxed ${state.isNightMode ? 'text-night-text/70' : 'text-warm-600/80'}`}>
                灯塔矗立在世界的尽头，白色的塔身在灰蒙蒙的天空下闪耀，像一位哨兵。玛雅一直热爱这个地方，尽管它已经被遗弃了二十年。
                <br /><br />
                她把车停在蜿蜒小路尽头，踏入充满盐分的空气中。老看守人的小屋蜷缩在灯塔旁边，像一个向父母寻求安慰的孩子。
                <br /><br />
                "来吧，"玛雅喃喃自语，拉紧外套。"让我们看看还剩下什么。"
                <br /><br />
                小屋的门吱呀一声打开，释放出灰尘和褪色记忆的气息。阳光透过脏窗户倾泻进来，照亮了舞动的灰尘颗粒。
                <br /><br />
                在角落的桌子上，她找到了它：一本皮革日记，页面因年代久远而泛黄。当她打开它时，祖母整齐的笔迹在页面上流淌。
                <br /><br />
                "1943年3月15日。战争在这里感觉很遥远，但我知道它在监视。德国潜艇已经在海峡被发现。今晚，我会让灯光比以往任何时候都更亮……"
                <br /><br />
                玛雅跌坐在椅子上，突然理解了祖母从未谈论过那些岁月的原因。灯塔守护者的女儿保守着将超越她生命的秘密。
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-6 pb-4 page-enter">
      <div className="mb-6">
        <h1 className={`text-2xl font-serif font-semibold mb-1 ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
          睡前阅读
        </h1>
        <p className={`text-sm ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
          给自己一段安静的阅读时光
        </p>
      </div>

      <div className="space-y-4">
        {bedtimeStories.map((story) => {
          const storyProgress = state.readingProgress[story.id] || 0;
          const isStarted = storyProgress > 0;

          return (
            <button
              key={story.id}
              onClick={() => handleSelectStory(story)}
              className={`w-full text-left rounded-xl p-5 transition-all duration-200 card-hover ${
                state.isNightMode ? 'bg-night-card' : 'bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      state.isNightMode ? 'bg-warm-400/20 text-warm-400' : 'bg-warm-100 text-warm-600'
                    }`}>
                      {story.genre}
                    </span>
                    {isStarted && (
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-500/20 text-green-600">
                        继续阅读
                      </span>
                    )}
                  </div>
                  <h2 className={`font-serif font-semibold text-lg mb-1 ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
                    {story.title}
                  </h2>
                  <p className={`text-sm mb-3 ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
                    {story.synopsis}
                  </p>
                  <div className={`flex items-center gap-4 text-xs ${state.isNightMode ? 'text-night-text/50' : 'text-warm-600/50'}`}>
                    <span>{story.author}</span>
                    <span className="w-1 h-1 rounded-full bg-current" />
                    <span>约 {story.readTime} 分钟</span>
                  </div>
                </div>
                {isStarted && (
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    state.isNightMode ? 'bg-warm-400/20' : 'bg-warm-100'
                  }`}>
                    <span className="text-warm-400 font-medium text-sm">{storyProgress}%</span>
                  </div>
                )}
              </div>
              {isStarted && (
                <div className={`mt-4 h-1 rounded-full ${state.isNightMode ? 'bg-night-bg' : 'bg-warm-100'}`}>
                  <div
                    className="h-full rounded-full bg-warm-400 transition-all"
                    style={{ width: `${storyProgress}%` }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Night mode reminder */}
      <div className={`mt-6 p-4 rounded-xl ${state.isNightMode ? 'bg-night-card' : 'bg-warm-100'}`}>
        <p className={`text-sm ${state.isNightMode ? 'text-night-text/70' : 'text-warm-600/80'}`}>
          💡 提示：开启夜间模式可获得更好的阅读体验
        </p>
      </div>
    </div>
  );
}
