import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveFormContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveFormContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveFormContextState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveFormContextContext = createContext<{
    state: ResponsiveFormContextState;
    dispatch: React.Dispatch<ResponsiveFormContextAction>;
} | undefined>(undefined);

const ResponsiveFormContextReducer = (state: ResponsiveFormContextState, action: ResponsiveFormContextAction): ResponsiveFormContextState => {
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

export const ResponsiveFormContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveFormContextReducer, initialState);

    return (
        <ResponsiveFormContextContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveFormContextContext.Provider>
    );
};

export const useResponsiveFormContext = () => {
    const context = useContext(ResponsiveFormContextContext);

// Refactor: Implement compound component pattern
const Form = ({ children, onSubmit }: FormProps) => {
  const [formData, setFormData] = useState({});
  
  const contextValue = useMemo(() => ({
    formData,
    setField: (name: string, value: any) => {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  }), [formData]);
  
  return (
    <FormContext.Provider value={contextValue}>
      <form onSubmit={onSubmit}>{children}</form>
    </FormContext.Provider>
  );
};
    if (!context) {
        throw new Error('useResponsiveFormContext must be used within a ResponsiveFormContextProvider');
    }
    return context;
};