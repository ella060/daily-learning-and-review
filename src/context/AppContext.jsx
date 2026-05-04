import { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  isNightMode: false,
  reflections: [],
  completedReflections: [],
  wordReviewHistory: [],
  readingProgress: {},
  selectedWordApp: '不背单词',
  notionApiKey: '',
  notionPageId: '',
};

function appReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_NIGHT_MODE':
      return { ...state, isNightMode: !state.isNightMode };
    case 'SET_NIGHT_MODE':
      return { ...state, isNightMode: action.payload };
    case 'ADD_REFLECTION':
      return {
        ...state,
        reflections: [...state.reflections, action.payload],
      };
    case 'COMPLETE_REFLECTION':
      return {
        ...state,
        completedReflections: [
          ...state.completedReflections,
          { date: new Date().toISOString().split('T')[0], category: action.payload },
        ],
      };
    case 'ADD_WORD_REVIEW':
      return {
        ...state,
        wordReviewHistory: [
          ...state.wordReviewHistory,
          { date: new Date().toISOString().split('T')[0], app: action.payload },
        ],
      };
    case 'UPDATE_READING_PROGRESS':
      return {
        ...state,
        readingProgress: {
          ...state.readingProgress,
          [action.payload.storyId]: action.payload.progress,
        },
      };
    case 'SET_WORD_APP':
      return { ...state, selectedWordApp: action.payload };
    case 'SET_NOTION_CONFIG':
      return { ...state, notionApiKey: action.payload.apiKey, notionPageId: action.payload.pageId };
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem('dailyEnglishState');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      } catch (e) {
        console.warn('Failed to load saved state');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('dailyEnglishState', JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
