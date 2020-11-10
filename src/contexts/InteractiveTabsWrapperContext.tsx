import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedAccordionHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedAccordionHookAction {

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
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedAccordionHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedAccordionHookContext = createContext<{
    state: AdvancedAccordionHookState;
    dispatch: React.Dispatch<AdvancedAccordionHookAction>;
} | undefined>(undefined);

const AdvancedAccordionHookReducer = (state: AdvancedAccordionHookState, action: AdvancedAccordionHookAction): AdvancedAccordionHookState => {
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

export const AdvancedAccordionHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedAccordionHookReducer, initialState);


// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
    return (
        <AdvancedAccordionHookContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedAccordionHookContext.Provider>
    );
};

export const useAdvancedAccordionHook = () => {
    const context = useContext(AdvancedAccordionHookContext);
    if (!context) {
        throw new Error('useAdvancedAccordionHook must be used within a AdvancedAccordionHookProvider');
    }
    return context;
};