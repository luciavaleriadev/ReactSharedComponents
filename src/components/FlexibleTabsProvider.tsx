import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartAccordionElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartAccordionElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartAccordionElementState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartAccordionElementContext = createContext<{
    state: SmartAccordionElementState;
    dispatch: React.Dispatch<SmartAccordionElementAction>;
} | undefined>(undefined);

const SmartAccordionElementReducer = (state: SmartAccordionElementState, action: SmartAccordionElementAction): SmartAccordionElementState => {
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

export const SmartAccordionElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartAccordionElementReducer, initialState);

    return (
        <SmartAccordionElementContext.Provider value={ state, dispatch }>
            {children}
        </SmartAccordionElementContext.Provider>
    );
};

export const useSmartAccordionElement = () => {
    const context = useContext(SmartAccordionElementContext);
    if (!context) {
        throw new Error('useSmartAccordionElement must be used within a SmartAccordionElementProvider');
    }
    return context;
};