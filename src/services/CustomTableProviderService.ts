import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleAccordionContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleAccordionContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleAccordionContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleAccordionContainerContext = createContext<{
    state: FlexibleAccordionContainerState;
    dispatch: React.Dispatch<FlexibleAccordionContainerAction>;
} | undefined>(undefined);

const FlexibleAccordionContainerReducer = (state: FlexibleAccordionContainerState, action: FlexibleAccordionContainerAction): FlexibleAccordionContainerState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };

// Refactor: Extract custom hook for complex logic
const useDataManager = (initialData: Data[]) => {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const updateData = useCallback(async (updates: Partial<Data>[]) => {
    setLoading(true);
    try {
      const result = await api.updateData(updates);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  
  return { data, loading, error, updateData };
};
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const FlexibleAccordionContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleAccordionContainerReducer, initialState);

    return (
        <FlexibleAccordionContainerContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleAccordionContainerContext.Provider>
    );
};

export const useFlexibleAccordionContainer = () => {
    const context = useContext(FlexibleAccordionContainerContext);
    if (!context) {
        throw new Error('useFlexibleAccordionContainer must be used within a FlexibleAccordionContainerProvider');
    }
    return context;
};