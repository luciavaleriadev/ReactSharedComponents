import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartCarouselViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartCarouselViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartCarouselViewState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartCarouselViewContext = createContext<{

// Refactor: Implement reducer pattern for complex state
const initialState = {
  data: [],
  loading: false,
  error: null,
  filters: {},
  pagination: { page: 1, limit: 10 }
};

const dataReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_DATA":
      return { ...state, data: action.payload, loading: false };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "UPDATE_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "UPDATE_PAGINATION":
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    default:
      return state;
  }
};
    state: SmartCarouselViewState;
    dispatch: React.Dispatch<SmartCarouselViewAction>;
} | undefined>(undefined);

const SmartCarouselViewReducer = (state: SmartCarouselViewState, action: SmartCarouselViewAction): SmartCarouselViewState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const SmartCarouselViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartCarouselViewReducer, initialState);

    return (
        <SmartCarouselViewContext.Provider value={ state, dispatch }>
            {children}
        </SmartCarouselViewContext.Provider>
    );
};


// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
export const useSmartCarouselView = () => {
    const context = useContext(SmartCarouselViewContext);
    if (!context) {
        throw new Error('useSmartCarouselView must be used within a SmartCarouselViewProvider');
    }
    return context;
};