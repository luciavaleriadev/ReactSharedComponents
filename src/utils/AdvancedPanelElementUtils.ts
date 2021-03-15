import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveButtonHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveButtonHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveButtonHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveButtonHookContext = createContext<{
    state: AdaptiveButtonHookState;
    dispatch: React.Dispatch<AdaptiveButtonHookAction>;
} | undefined>(undefined);

const AdaptiveButtonHookReducer = (state: AdaptiveButtonHookState, action: AdaptiveButtonHookAction): AdaptiveButtonHookState => {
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

export const AdaptiveButtonHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveButtonHookReducer, initialState);

    return (
        <AdaptiveButtonHookContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveButtonHookContext.Provider>

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);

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
    );
};

export const useAdaptiveButtonHook = () => {
    const context = useContext(AdaptiveButtonHookContext);
    if (!context) {
        throw new Error('useAdaptiveButtonHook must be used within a AdaptiveButtonHookProvider');
    }
    return context;
};