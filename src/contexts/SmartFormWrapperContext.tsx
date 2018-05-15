import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveButtonHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveButtonHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveButtonHookState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveButtonHookContext = createContext<{
    state: ResponsiveButtonHookState;
    dispatch: React.Dispatch<ResponsiveButtonHookAction>;
} | undefined>(undefined);

const ResponsiveButtonHookReducer = (state: ResponsiveButtonHookState, action: ResponsiveButtonHookAction): ResponsiveButtonHookState => {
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
};

export const ResponsiveButtonHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveButtonHookReducer, initialState);

    return (
        <ResponsiveButtonHookContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveButtonHookContext.Provider>
    );
};

export const useResponsiveButtonHook = () => {
    const context = useContext(ResponsiveButtonHookContext);
    if (!context) {
        throw new Error('useResponsiveButtonHook must be used within a ResponsiveButtonHookProvider');
    }
    return context;
};