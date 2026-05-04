import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { reflectionQuestions } from '../data/content';

const categoryIcons = {
  star: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  ),
  heart: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
  leaf: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  ),
  target: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  ),
};

export default function Reflection() {
  const { state, dispatch } = useApp();
  const [answers, setAnswers] = useState({});
  const [saved, setSaved] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingCategory, setRecordingCategory] = useState(null);
  const [showNotionSettings, setShowNotionSettings] = useState(false);
  const [notionApiKey, setNotionApiKey] = useState(state.notionApiKey || '');
  const [notionPageId, setNotionPageId] = useState(state.notionPageId || '');
  const [syncingToNotion, setSyncingToNotion] = useState(false);
  const [notionSyncStatus, setNotionSyncStatus] = useState(null);

  const recognitionRef = useRef(null);
  const textareaRefs = useRef({});

  const todayDate = new Date().toISOString().split('T')[0];
  const todayReflections = state.reflections.filter((r) => r.date === todayDate);
  const isAlreadySaved = todayReflections.length > 0;

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (recordingCategory) {
          setAnswers((prev) => ({
            ...prev,
            [recordingCategory]: (prev[recordingCategory] || '') + transcript,
          }));
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
        setRecordingCategory(null);
      };

      recognitionRef.current.onend = () => {
        if (isRecording) {
          recognitionRef.current.start();
        }
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [isRecording]);

  const toggleRecording = (category) => {
    if (isRecording && recordingCategory === category) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      setRecordingCategory(null);
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.lang = 'en-US';
        recognitionRef.current.start();
        setIsRecording(true);
        setRecordingCategory(category);
      }
    }
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setSaved(false);
  };

  const handleSave = async () => {
    const reflection = {
      date: todayDate,
      answers,
      savedAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_REFLECTION', payload: reflection });

    Object.keys(answers).forEach((category) => {
      if (answers[category]?.trim()) {
        dispatch({ type: 'COMPLETE_REFLECTION', payload: category });
      }
    });

    setSaved(true);

    if (state.notionApiKey && state.notionPageId) {
      await syncToNotion(reflection);
    }
  };

  const syncToNotion = async (reflection) => {
    setSyncingToNotion(true);
    setNotionSyncStatus(null);

    try {
      const content = reflectionQuestions.map((q) => {
        const answer = reflection.answers[q.category] || '';
        return answer ? `## ${q.label}\n${answer}` : '';
      }).filter(Boolean).join('\n\n');

      const response = await fetch('https://api.notion.com/v1/pages', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${state.notionApiKey}`,
          'Content-Type': 'application/json',
          'Notion-Version': '2022-06-28',
        },
        body: JSON.stringify({
          parent: { page_id: state.notionPageId },
          properties: {
            'Name': {
              title: [{ text: { content: `Daily Reflection - ${reflection.date}` } }]
            },
            'Date': {
              date: { start: reflection.date }
            }
          },
          children: [{
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: `Reflection - ${reflection.date}` } }]
            }
          }, {
            object: 'block',
            type: 'paragraph',
            paragraph: {
              rich_text: [{ type: 'text', text: { content } }]
            }
          }]
        }),
      });

      if (response.ok) {
        setNotionSyncStatus('success');
      } else {
        const errorData = await response.json();
        setNotionSyncStatus('error');
        console.error('Notion API error:', errorData);
      }
    } catch (error) {
      setNotionSyncStatus('error');
      console.error('Notion sync error:', error);
    }

    setSyncingToNotion(false);
  };

  const handleNotionSave = () => {
    dispatch({ type: 'SET_NOTION_CONFIG', payload: { apiKey: notionApiKey, pageId: notionPageId } });
    setShowNotionSettings(false);
  };

  const handleClear = () => {
    setAnswers({});
    setSaved(false);
  };

  return (
    <div className="px-4 pt-6 pb-4 page-enter">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`text-2xl font-serif font-semibold mb-1 ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
              每日复盘
            </h1>
            <p className={`text-sm ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
              {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })}
            </p>
          </div>
          <button
            onClick={() => setShowNotionSettings(!showNotionSettings)}
            className={`p-2 rounded-lg ${state.isNightMode ? 'hover:bg-warm-400/20' : 'hover:bg-warm-100'}`}
          >
            <svg className="w-5 h-5 text-warm-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Notion Settings Panel */}
      {showNotionSettings && (
        <div className={`rounded-xl p-4 mb-6 ${state.isNightMode ? 'bg-night-card' : 'bg-white'}`}>
          <h3 className={`font-medium mb-3 ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
            Notion 自动同步设置
          </h3>
          <div className="space-y-3">
            <div>
              <label className={`text-xs mb-1 block ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
                Notion API Key
              </label>
              <input
                type="password"
                value={notionApiKey}
                onChange={(e) => setNotionApiKey(e.target.value)}
                placeholder="secret_xxx..."
                className={`w-full p-3 rounded-xl text-sm ${
                  state.isNightMode
                    ? 'bg-night-bg text-night-text placeholder:text-night-text/40'
                    : 'bg-warm-50 text-warm-800 placeholder:text-warm-600/40'
                }`}
              />
            </div>
            <div>
              <label className={`text-xs mb-1 block ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
                Page ID
              </label>
              <input
                type="text"
                value={notionPageId}
                onChange={(e) => setNotionPageId(e.target.value)}
                placeholder="32位字母数字组合"
                className={`w-full p-3 rounded-xl text-sm ${
                  state.isNightMode
                    ? 'bg-night-bg text-night-text placeholder:text-night-text/40'
                    : 'bg-warm-50 text-warm-800 placeholder:text-warm-600/40'
                }`}
              />
            </div>
            <button
              onClick={handleNotionSave}
              className="w-full py-2.5 rounded-xl text-sm font-medium bg-warm-400 text-white hover:bg-warm-500 transition-colors"
            >
              保存设置
            </button>
          </div>
        </div>
      )}

      {isAlreadySaved && !saved ? (
        <div className={`rounded-xl p-6 text-center ${state.isNightMode ? 'bg-night-card' : 'bg-white'}`}>
          <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
            state.isNightMode ? 'bg-warm-400/20' : 'bg-warm-100'
          }`}>
            <svg className="w-8 h-8 text-warm-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className={`font-serif text-xl font-semibold mb-2 ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
            今日复盘已完成
          </h2>
          <p className={`text-sm mb-4 ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
            你已经用英文记录了今天的思考，继续保持
          </p>
          <button
            onClick={() => setSaved(true)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              state.isNightMode
                ? 'bg-warm-400/20 text-warm-400 hover:bg-warm-400/30'
                : 'bg-warm-100 text-warm-600 hover:bg-warm-200'
            }`}
          >
            查看/编辑
          </button>
        </div>
      ) : (
        <>
          {/* Voice Input Hint */}
          <div className={`rounded-xl p-3 mb-6 flex items-center gap-3 ${state.isNightMode ? 'bg-night-card' : 'bg-white'}`}>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${state.isNightMode ? 'bg-warm-400/20' : 'bg-warm-100'}`}>
              <svg className="w-4 h-4 text-warm-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
              </svg>
            </div>
            <p className={`text-xs ${state.isNightMode ? 'text-night-text/70' : 'text-warm-600/80'}`}>
              点击麦克风按钮开始语音输入（英文），再次点击结束
            </p>
          </div>

          {/* Reflection Questions */}
          <div className="space-y-4 mb-6">
            {reflectionQuestions.map((question) => (
              <div
                key={question.id}
                className={`rounded-xl p-5 ${state.isNightMode ? 'bg-night-card' : 'bg-white'}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      state.isNightMode ? 'bg-warm-400/20 text-warm-400' : 'bg-warm-100 text-warm-500'
                    }`}>
                      {categoryIcons[question.icon]}
                    </div>
                    <span className={`font-medium ${state.isNightMode ? 'text-night-text' : 'text-warm-800'}`}>
                      {question.label}
                    </span>
                  </div>
                  {recognitionRef.current && (
                    <button
                      onClick={() => toggleRecording(question.category)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        isRecording && recordingCategory === question.category
                          ? 'bg-red-500 text-white animate-pulse'
                          : state.isNightMode
                          ? 'bg-warm-400/20 text-warm-400 hover:bg-warm-400/30'
                          : 'bg-warm-100 text-warm-500 hover:bg-warm-200'
                      }`}
                    >
                      {isRecording && recordingCategory === question.category ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <rect x="6" y="6" width="12" height="12" rx="2" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                        </svg>
                      )}
                    </button>
                  )}
                </div>
                <textarea
                  ref={(el) => (textareaRefs.current[question.category] = el)}
                  value={answers[question.category] || ''}
                  onChange={(e) => handleAnswerChange(question.category, e.target.value)}
                  placeholder={question.placeholder}
                  rows={3}
                  className={`w-full p-3 rounded-xl text-sm leading-relaxed resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-warm-400/30 ${
                    state.isNightMode
                      ? 'bg-night-bg text-night-text placeholder:text-night-text/40'
                      : 'bg-warm-50 text-warm-800 placeholder:text-warm-600/40'
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleClear}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${
                state.isNightMode
                  ? 'bg-night-card text-night-text/70 hover:bg-warm-700/30'
                  : 'bg-warm-100 text-warm-600/70 hover:bg-warm-200'
              }`}
            >
              清空
            </button>
            <button
              onClick={handleSave}
              disabled={syncingToNotion}
              className="flex-[2] py-3 rounded-xl text-sm font-medium bg-warm-400 text-white hover:bg-warm-500 transition-colors disabled:opacity-50"
            >
              {syncingToNotion ? '同步中...' : '保存并同步到 Notion'}
            </button>
          </div>

          {saved && notionSyncStatus && (
            <div className={`mt-4 p-4 rounded-xl text-center ${
              notionSyncStatus === 'success'
                ? state.isNightMode ? 'bg-green-500/10' : 'bg-green-50'
                : state.isNightMode ? 'bg-red-500/10' : 'bg-red-50'
            }`}>
              <p className={`text-sm ${
                notionSyncStatus === 'success'
                  ? state.isNightMode ? 'text-green-400' : 'text-green-600'
                  : state.isNightMode ? 'text-red-400' : 'text-red-600'
              }`}>
                {notionSyncStatus === 'success' ? '✓ 已同步到 Notion' : '✗ Notion 同步失败，请检查设置'}
              </p>
            </div>
          )}
        </>
      )}

      {/* Past Reflections */}
      {state.reflections.length > 0 && (
        <div className="mt-8">
          <h2 className={`text-sm font-medium mb-4 ${state.isNightMode ? 'text-night-text/60' : 'text-warm-600/70'}`}>
            历史复盘
          </h2>
          <div className="space-y-3">
            {state.reflections.slice(-7).reverse().map((reflection, index) => (
              <div
                key={index}
                className={`rounded-xl p-4 ${state.isNightMode ? 'bg-night-card' : 'bg-white'}`}
              >
                <p className={`text-xs mb-2 ${state.isNightMode ? 'text-night-text/50' : 'text-warm-600/50'}`}>
                  {new Date(reflection.date).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })}
                </p>
                <div className="space-y-2">
                  {reflectionQuestions.map((q) => (
                    reflection.answers[q.category]?.trim() && (
                      <p key={q.category} className={`text-sm ${state.isNightMode ? 'text-night-text/80' : 'text-warm-700'}`}>
                        <span className="font-medium">{q.label}: </span>
                        {reflection.answers[q.category]}
                      </p>
                    )
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}