import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartCarouselContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartCarouselContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartCarouselContextState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartCarouselContextContext = createContext<{
    state: SmartCarouselContextState;
    dispatch: React.Dispatch<SmartCarouselContextAction>;
} | undefined>(undefined);

const SmartCarouselContextReducer = (state: SmartCarouselContextState, action: SmartCarouselContextAction): SmartCarouselContextState => {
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
            return state;
    }
};

export const SmartCarouselContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartCarouselContextReducer, initialState);

    return (
        <SmartCarouselContextContext.Provider value={ state, dispatch }>
            {children}
        </SmartCarouselContextContext.Provider>
    );
};

export const useSmartCarouselContext = () => {
    const context = useContext(SmartCarouselContextContext);
    if (!context) {
        throw new Error('useSmartCarouselContext must be used within a SmartCarouselContextProvider');
    }
    return context;
};