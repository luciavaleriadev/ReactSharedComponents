import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleTableWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);

interface FlexibleTableWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleTableWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleTableWrapperContext = createContext<{
    state: FlexibleTableWrapperState;
    dispatch: React.Dispatch<FlexibleTableWrapperAction>;
} | undefined>(undefined);

const FlexibleTableWrapperReducer = (state: FlexibleTableWrapperState, action: FlexibleTableWrapperAction): FlexibleTableWrapperState => {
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

export const FlexibleTableWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleTableWrapperReducer, initialState);

    return (
        <FlexibleTableWrapperContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleTableWrapperContext.Provider>
    );
};

export const useFlexibleTableWrapper = () => {
    const context = useContext(FlexibleTableWrapperContext);
    if (!context) {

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
        throw new Error('useFlexibleTableWrapper must be used within a FlexibleTableWrapperProvider');
    }
    return context;
};