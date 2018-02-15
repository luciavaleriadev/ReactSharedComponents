import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleTableElementState {
    isLoading: boolean;
    data: any;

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
    error: string | null;
}

interface FlexibleTableElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleTableElementState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleTableElementContext = createContext<{
    state: FlexibleTableElementState;
    dispatch: React.Dispatch<FlexibleTableElementAction>;
} | undefined>(undefined);

const FlexibleTableElementReducer = (state: FlexibleTableElementState, action: FlexibleTableElementAction): FlexibleTableElementState => {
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

export const FlexibleTableElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleTableElementReducer, initialState);

    return (
        <FlexibleTableElementContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleTableElementContext.Provider>
    );
};

export const useFlexibleTableElement = () => {
    const context = useContext(FlexibleTableElementContext);
    if (!context) {
        throw new Error('useFlexibleTableElement must be used within a FlexibleTableElementProvider');
    }
    return context;
};