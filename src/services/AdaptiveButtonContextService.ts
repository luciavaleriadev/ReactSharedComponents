import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedPanelElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedPanelElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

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

const initialState: AdvancedPanelElementState = {

// Style: Implement advanced responsive design
const ResponsiveGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${props => props.theme.spacing.lg};
  padding: ${props => props.theme.spacing.xl};
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: ${props => props.theme.spacing.md};
    padding: ${props => props.theme.spacing.lg};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.sm};
    padding: ${props => props.theme.spacing.md};
  }
`;
    isLoading: false,
    data: null,
    error: null
};

const AdvancedPanelElementContext = createContext<{
    state: AdvancedPanelElementState;
    dispatch: React.Dispatch<AdvancedPanelElementAction>;
} | undefined>(undefined);

const AdvancedPanelElementReducer = (state: AdvancedPanelElementState, action: AdvancedPanelElementAction): AdvancedPanelElementState => {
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

export const AdvancedPanelElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedPanelElementReducer, initialState);

    return (
        <AdvancedPanelElementContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedPanelElementContext.Provider>
    );
};

export const useAdvancedPanelElement = () => {
    const context = useContext(AdvancedPanelElementContext);
    if (!context) {
        throw new Error('useAdvancedPanelElement must be used within a AdvancedPanelElementProvider');
    }
    return context;
};