import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomAccordionContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomAccordionContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomAccordionContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomAccordionContainerContext = createContext<{
    state: CustomAccordionContainerState;
    dispatch: React.Dispatch<CustomAccordionContainerAction>;
} | undefined>(undefined);

const CustomAccordionContainerReducer = (state: CustomAccordionContainerState, action: CustomAccordionContainerAction): CustomAccordionContainerState => {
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
    }
};

export const CustomAccordionContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomAccordionContainerReducer, initialState);

    return (
        <CustomAccordionContainerContext.Provider value={ state, dispatch }>
            {children}
        </CustomAccordionContainerContext.Provider>
    );
};

export const useCustomAccordionContainer = () => {
    const context = useContext(CustomAccordionContainerContext);
    if (!context) {
        throw new Error('useCustomAccordionContainer must be used within a CustomAccordionContainerProvider');
    }
    return context;
};