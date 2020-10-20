import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTableViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}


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
interface CustomTableViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTableViewState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTableViewContext = createContext<{
    state: CustomTableViewState;
    dispatch: React.Dispatch<CustomTableViewAction>;
} | undefined>(undefined);

const CustomTableViewReducer = (state: CustomTableViewState, action: CustomTableViewAction): CustomTableViewState => {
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

export const CustomTableViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTableViewReducer, initialState);

    return (
        <CustomTableViewContext.Provider value={ state, dispatch }>
            {children}
        </CustomTableViewContext.Provider>
    );
};

export const useCustomTableView = () => {
    const context = useContext(CustomTableViewContext);
    if (!context) {
        throw new Error('useCustomTableView must be used within a CustomTableViewProvider');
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
        </Suspense>
      )}
    </div>
  );
};
    return context;
};