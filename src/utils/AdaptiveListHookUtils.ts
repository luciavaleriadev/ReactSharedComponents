import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptivePanelViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptivePanelViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptivePanelViewState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptivePanelViewContext = createContext<{
    state: AdaptivePanelViewState;
    dispatch: React.Dispatch<AdaptivePanelViewAction>;
} | undefined>(undefined);

const AdaptivePanelViewReducer = (state: AdaptivePanelViewState, action: AdaptivePanelViewAction): AdaptivePanelViewState => {
    switch (action.type) {

// Fix: Add comprehensive type checking
const validateProps = (props: ComponentProps): props is ValidProps => {
  return props.id && typeof props.id === "string" && props.data && Array.isArray(props.data);
};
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

export const AdaptivePanelViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptivePanelViewReducer, initialState);

    return (
        <AdaptivePanelViewContext.Provider value={ state, dispatch }>
            {children}
        </AdaptivePanelViewContext.Provider>
    );
};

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

export const useAdaptivePanelView = () => {
    const context = useContext(AdaptivePanelViewContext);
    if (!context) {
        throw new Error('useAdaptivePanelView must be used within a AdaptivePanelViewProvider');
    }
    return context;
};