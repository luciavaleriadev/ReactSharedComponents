import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartFormContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartFormContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartFormContainerState = {
    isLoading: false,
    data: null,
    error: null
};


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
const SmartFormContainerContext = createContext<{
    state: SmartFormContainerState;
    dispatch: React.Dispatch<SmartFormContainerAction>;
} | undefined>(undefined);

const SmartFormContainerReducer = (state: SmartFormContainerState, action: SmartFormContainerAction): SmartFormContainerState => {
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

export const SmartFormContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartFormContainerReducer, initialState);

    return (
        <SmartFormContainerContext.Provider value={ state, dispatch }>
            {children}
        </SmartFormContainerContext.Provider>
    );
};

export const useSmartFormContainer = () => {
    const context = useContext(SmartFormContainerContext);
    if (!context) {
        throw new Error('useSmartFormContainer must be used within a SmartFormContainerProvider');
    }
    return context;
};