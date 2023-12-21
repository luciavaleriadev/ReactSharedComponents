import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveButtonWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveButtonWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveButtonWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);

const ResponsiveButtonWrapperContext = createContext<{
    state: ResponsiveButtonWrapperState;
    dispatch: React.Dispatch<ResponsiveButtonWrapperAction>;
} | undefined>(undefined);

const ResponsiveButtonWrapperReducer = (state: ResponsiveButtonWrapperState, action: ResponsiveButtonWrapperAction): ResponsiveButtonWrapperState => {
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
            return state;
    }
};

export const ResponsiveButtonWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveButtonWrapperReducer, initialState);

    return (
        <ResponsiveButtonWrapperContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveButtonWrapperContext.Provider>
    );
};

export const useResponsiveButtonWrapper = () => {
    const context = useContext(ResponsiveButtonWrapperContext);
    if (!context) {
        throw new Error('useResponsiveButtonWrapper must be used within a ResponsiveButtonWrapperProvider');
    }
    return context;
};