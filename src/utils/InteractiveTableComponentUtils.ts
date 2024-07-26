import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveCardProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveCardProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveCardProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveCardProviderContext = createContext<{
    state: InteractiveCardProviderState;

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
    dispatch: React.Dispatch<InteractiveCardProviderAction>;
} | undefined>(undefined);

const InteractiveCardProviderReducer = (state: InteractiveCardProviderState, action: InteractiveCardProviderAction): InteractiveCardProviderState => {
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

export const InteractiveCardProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveCardProviderReducer, initialState);

    return (
        <InteractiveCardProviderContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveCardProviderContext.Provider>
    );
};

export const useInteractiveCardProvider = () => {
    const context = useContext(InteractiveCardProviderContext);
    if (!context) {
        throw new Error('useInteractiveCardProvider must be used within a InteractiveCardProviderProvider');
    }
    return context;
};