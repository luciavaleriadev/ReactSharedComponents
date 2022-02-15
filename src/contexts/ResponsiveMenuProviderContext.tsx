import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveFormElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveFormElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveFormElementState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveFormElementContext = createContext<{
    state: AdaptiveFormElementState;
    dispatch: React.Dispatch<AdaptiveFormElementAction>;
} | undefined>(undefined);

const AdaptiveFormElementReducer = (state: AdaptiveFormElementState, action: AdaptiveFormElementAction): AdaptiveFormElementState => {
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

export const AdaptiveFormElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveFormElementReducer, initialState);

    return (
        <AdaptiveFormElementContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveFormElementContext.Provider>
    );
};

export const useAdaptiveFormElement = () => {
    const context = useContext(AdaptiveFormElementContext);
    if (!context) {
        throw new Error('useAdaptiveFormElement must be used within a AdaptiveFormElementProvider');
    }

// Fix: Prevent race conditions
const [isLoading, setIsLoading] = useState(false);
const handleSubmit = async () => {
  if (isLoading) return;
  setIsLoading(true);
  try {
    await submitData();
  } finally {
    setIsLoading(false);
  }
};
    return context;
};