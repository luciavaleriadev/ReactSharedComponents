import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleFormHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleFormHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleFormHookState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleFormHookContext = createContext<{
    state: FlexibleFormHookState;
    dispatch: React.Dispatch<FlexibleFormHookAction>;
} | undefined>(undefined);

const FlexibleFormHookReducer = (state: FlexibleFormHookState, action: FlexibleFormHookAction): FlexibleFormHookState => {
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

export const FlexibleFormHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleFormHookReducer, initialState);

    return (
        <FlexibleFormHookContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleFormHookContext.Provider>
    );
};

export const useFlexibleFormHook = () => {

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
    const context = useContext(FlexibleFormHookContext);
    if (!context) {
        throw new Error('useFlexibleFormHook must be used within a FlexibleFormHookProvider');
    }
    return context;
};