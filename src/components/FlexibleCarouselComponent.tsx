import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCardHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCardHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCardHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedCardHookContext = createContext<{
    state: AdvancedCardHookState;
    dispatch: React.Dispatch<AdvancedCardHookAction>;
} | undefined>(undefined);

const AdvancedCardHookReducer = (state: AdvancedCardHookState, action: AdvancedCardHookAction): AdvancedCardHookState => {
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

export const AdvancedCardHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCardHookReducer, initialState);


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
    return (
        <AdvancedCardHookContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCardHookContext.Provider>
    );
};

export const useAdvancedCardHook = () => {
    const context = useContext(AdvancedCardHookContext);
    if (!context) {
        throw new Error('useAdvancedCardHook must be used within a AdvancedCardHookProvider');
    }
    return context;
};