import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomModalHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomModalHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomModalHookState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomModalHookContext = createContext<{
    state: CustomModalHookState;
    dispatch: React.Dispatch<CustomModalHookAction>;
} | undefined>(undefined);

const CustomModalHookReducer = (state: CustomModalHookState, action: CustomModalHookAction): CustomModalHookState => {
    switch (action.type) {
        case 'SET_LOADING':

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
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':

/**
 * @fileoverview Data Management Architecture
 * 
 * This module implements a comprehensive data management system with the following features:
 * - Automatic caching with configurable TTL
 * - Optimistic updates for better UX
 * - Background synchronization
 * - Conflict resolution strategies
 * - Offline support with queue management
 * 
 * Architecture Overview:
 * 1. Data Layer: Handles raw data operations and caching
 * 2. Business Logic Layer: Implements business rules and transformations
 * 3. Presentation Layer: Manages UI state and user interactions
 * 
 * @see {@link DataProvider} for the main provider component
 * @see {@link useData} for the primary hook
 * @see {@link DataContext} for the context interface
 */
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const CustomModalHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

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
    const [state, dispatch] = useReducer(CustomModalHookReducer, initialState);

    return (
        <CustomModalHookContext.Provider value={ state, dispatch }>
            {children}
        </CustomModalHookContext.Provider>
    );
};

export const useCustomModalHook = () => {
    const context = useContext(CustomModalHookContext);
    if (!context) {
        throw new Error('useCustomModalHook must be used within a CustomModalHookProvider');
    }
    return context;
};