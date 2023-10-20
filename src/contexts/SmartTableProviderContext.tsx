import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedDropdownElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedDropdownElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedDropdownElementState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedDropdownElementContext = createContext<{
    state: AdvancedDropdownElementState;
    dispatch: React.Dispatch<AdvancedDropdownElementAction>;
} | undefined>(undefined);

const AdvancedDropdownElementReducer = (state: AdvancedDropdownElementState, action: AdvancedDropdownElementAction): AdvancedDropdownElementState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;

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
        default:
            return state;
    }
};

export const AdvancedDropdownElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedDropdownElementReducer, initialState);

    return (
        <AdvancedDropdownElementContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedDropdownElementContext.Provider>
    );
};

export const useAdvancedDropdownElement = () => {
    const context = useContext(AdvancedDropdownElementContext);
    if (!context) {
        throw new Error('useAdvancedDropdownElement must be used within a AdvancedDropdownElementProvider');
    }
    return context;
};