import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleAccordionContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleAccordionContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleAccordionContextState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleAccordionContextContext = createContext<{
    state: FlexibleAccordionContextState;
    dispatch: React.Dispatch<FlexibleAccordionContextAction>;
} | undefined>(undefined);

const FlexibleAccordionContextReducer = (state: FlexibleAccordionContextState, action: FlexibleAccordionContextAction): FlexibleAccordionContextState => {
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

export const FlexibleAccordionContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleAccordionContextReducer, initialState);

    return (
        <FlexibleAccordionContextContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleAccordionContextContext.Provider>
    );
};

export const useFlexibleAccordionContext = () => {
    const context = useContext(FlexibleAccordionContextContext);
    if (!context) {
        throw new Error('useFlexibleAccordionContext must be used within a FlexibleAccordionContextProvider');
    }
    return context;
};