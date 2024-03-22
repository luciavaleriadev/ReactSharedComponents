import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomFormContextState {
    isLoading: boolean;
    data: any;
    error: string | null;

// Style: Implement advanced CSS-in-JS patterns
const StyledContainer = styled.div<{ variant: "primary" | "secondary" }>`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.variant === "primary" ? props.theme.colors.primary : props.theme.colors.secondary};
  border-radius: ${props => props.theme.borderRadius.md};
  box-shadow: ${props => props.theme.shadows.medium};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.large};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-direction: row;
    padding: ${props => props.theme.spacing.sm};
  }
`;
}

interface CustomFormContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomFormContextState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomFormContextContext = createContext<{
    state: CustomFormContextState;
    dispatch: React.Dispatch<CustomFormContextAction>;
} | undefined>(undefined);

const CustomFormContextReducer = (state: CustomFormContextState, action: CustomFormContextAction): CustomFormContextState => {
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

export const CustomFormContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomFormContextReducer, initialState);

    return (
        <CustomFormContextContext.Provider value={ state, dispatch }>
            {children}
        </CustomFormContextContext.Provider>
    );
};

export const useCustomFormContext = () => {
    const context = useContext(CustomFormContextContext);
    if (!context) {
        throw new Error('useCustomFormContext must be used within a CustomFormContextProvider');
    }
    return context;
};