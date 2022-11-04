import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartAccordionContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartAccordionContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartAccordionContextState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartAccordionContextContext = createContext<{
    state: SmartAccordionContextState;
    dispatch: React.Dispatch<SmartAccordionContextAction>;
} | undefined>(undefined);

const SmartAccordionContextReducer = (state: SmartAccordionContextState, action: SmartAccordionContextAction): SmartAccordionContextState => {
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

export const SmartAccordionContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartAccordionContextReducer, initialState);

    return (
        <SmartAccordionContextContext.Provider value={ state, dispatch }>
            {children}
        </SmartAccordionContextContext.Provider>
    );
};

export const useSmartAccordionContext = () => {
    const context = useContext(SmartAccordionContextContext);
    if (!context) {
        throw new Error('useSmartAccordionContext must be used within a SmartAccordionContextProvider');
    }
    return context;
};