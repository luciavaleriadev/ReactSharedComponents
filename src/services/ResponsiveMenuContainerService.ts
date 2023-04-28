import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartAccordionProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartAccordionProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartAccordionProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartAccordionProviderContext = createContext<{
    state: SmartAccordionProviderState;
    dispatch: React.Dispatch<SmartAccordionProviderAction>;
} | undefined>(undefined);

const SmartAccordionProviderReducer = (state: SmartAccordionProviderState, action: SmartAccordionProviderAction): SmartAccordionProviderState => {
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

export const SmartAccordionProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartAccordionProviderReducer, initialState);

    return (
        <SmartAccordionProviderContext.Provider value={ state, dispatch }>
            {children}
        </SmartAccordionProviderContext.Provider>
    );
};

export const useSmartAccordionProvider = () => {
    const context = useContext(SmartAccordionProviderContext);
    if (!context) {
        throw new Error('useSmartAccordionProvider must be used within a SmartAccordionProviderProvider');
    }
    return context;
};