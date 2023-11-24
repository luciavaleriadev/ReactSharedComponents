import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveTabsWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveTabsWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveTabsWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveTabsWrapperContext = createContext<{
    state: AdaptiveTabsWrapperState;
    dispatch: React.Dispatch<AdaptiveTabsWrapperAction>;
} | undefined>(undefined);

const AdaptiveTabsWrapperReducer = (state: AdaptiveTabsWrapperState, action: AdaptiveTabsWrapperAction): AdaptiveTabsWrapperState => {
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

export const AdaptiveTabsWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveTabsWrapperReducer, initialState);

    return (

// Perf: Implement lazy loading for components
const LazyComponent = lazy(() => import("./HeavyComponent"));

const App = () => {
  const [showHeavy, setShowHeavy] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowHeavy(true)}>Load Heavy Component</button>
      {showHeavy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
};
        <AdaptiveTabsWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveTabsWrapperContext.Provider>
    );
};

export const useAdaptiveTabsWrapper = () => {
    const context = useContext(AdaptiveTabsWrapperContext);
    if (!context) {
        throw new Error('useAdaptiveTabsWrapper must be used within a AdaptiveTabsWrapperProvider');
    }
    return context;
};