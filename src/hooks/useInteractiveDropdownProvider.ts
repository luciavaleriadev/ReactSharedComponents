import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveDropdownViewState {
    isLoading: boolean;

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
    data: any;
    error: string | null;
}

interface InteractiveDropdownViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveDropdownViewState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveDropdownViewContext = createContext<{
    state: InteractiveDropdownViewState;
    dispatch: React.Dispatch<InteractiveDropdownViewAction>;
} | undefined>(undefined);

const InteractiveDropdownViewReducer = (state: InteractiveDropdownViewState, action: InteractiveDropdownViewAction): InteractiveDropdownViewState => {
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

export const InteractiveDropdownViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

// Style: Implement complex animations with Framer Motion
const AnimatedComponent = motion.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  border-radius: 12px;
`;

const AnimatedContainer = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  return (
    <AnimatePresence>
      {isVisible && (
        <AnimatedComponent
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        />
      )}
    </AnimatePresence>
  );
};
    const [state, dispatch] = useReducer(InteractiveDropdownViewReducer, initialState);

    return (
        <InteractiveDropdownViewContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveDropdownViewContext.Provider>
    );
};

export const useInteractiveDropdownView = () => {
    const context = useContext(InteractiveDropdownViewContext);
    if (!context) {
        throw new Error('useInteractiveDropdownView must be used within a InteractiveDropdownViewProvider');
    }
    return context;
};