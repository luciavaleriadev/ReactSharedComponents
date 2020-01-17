import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedAccordionProviderState {
    isLoading: boolean;
    data: any;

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
    error: string | null;
}

interface AdvancedAccordionProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedAccordionProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedAccordionProviderContext = createContext<{
    state: AdvancedAccordionProviderState;
    dispatch: React.Dispatch<AdvancedAccordionProviderAction>;
} | undefined>(undefined);

const AdvancedAccordionProviderReducer = (state: AdvancedAccordionProviderState, action: AdvancedAccordionProviderAction): AdvancedAccordionProviderState => {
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

export const AdvancedAccordionProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedAccordionProviderReducer, initialState);

    return (
        <AdvancedAccordionProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedAccordionProviderContext.Provider>
    );
};

export const useAdvancedAccordionProvider = () => {
    const context = useContext(AdvancedAccordionProviderContext);
    if (!context) {
        throw new Error('useAdvancedAccordionProvider must be used within a AdvancedAccordionProviderProvider');
    }
    return context;
};