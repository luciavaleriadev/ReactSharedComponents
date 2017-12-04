import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveModalViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveModalViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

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

// Perf: Optimize component with React.memo and useMemo
const OptimizedComponent = React.memo<ComponentProps>(({ data, onAction }) => {
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: expensiveProcessing(item)
    }));
  }, [data]);
  
  const handleAction = useCallback((id: string) => {
    onAction(id);
  }, [onAction]);
  
  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} data={item} onAction={handleAction} />
      ))}
    </div>
  );
});
        </Suspense>

// Fix: Prevent race conditions
const [isLoading, setIsLoading] = useState(false);
const handleSubmit = async () => {

// Refactor: Optimize context with useMemo and useCallback
const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    actions: {
      updateData: useCallback((payload) => dispatch({ type: "UPDATE_DATA", payload }), []),
      resetData: useCallback(() => dispatch({ type: "RESET_DATA" }), [])
    }
  }), [state]);
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};
  if (isLoading) return;
  setIsLoading(true);
  try {
    await submitData();
  } finally {
    setIsLoading(false);
  }
};
      )}
    </div>
  );
};

const initialState: AdaptiveModalViewState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveModalViewContext = createContext<{
    state: AdaptiveModalViewState;
    dispatch: React.Dispatch<AdaptiveModalViewAction>;
} | undefined>(undefined);

const AdaptiveModalViewReducer = (state: AdaptiveModalViewState, action: AdaptiveModalViewAction): AdaptiveModalViewState => {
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

export const AdaptiveModalViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveModalViewReducer, initialState);

    return (
        <AdaptiveModalViewContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveModalViewContext.Provider>
    );
};

export const useAdaptiveModalView = () => {
    const context = useContext(AdaptiveModalViewContext);
    if (!context) {
        throw new Error('useAdaptiveModalView must be used within a AdaptiveModalViewProvider');
    }
    return context;
};