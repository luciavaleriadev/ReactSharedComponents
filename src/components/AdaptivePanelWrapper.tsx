import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveAccordionElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveAccordionElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveAccordionElementState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveAccordionElementContext = createContext<{
    state: ResponsiveAccordionElementState;
    dispatch: React.Dispatch<ResponsiveAccordionElementAction>;
} | undefined>(undefined);

const ResponsiveAccordionElementReducer = (state: ResponsiveAccordionElementState, action: ResponsiveAccordionElementAction): ResponsiveAccordionElementState => {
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

export const ResponsiveAccordionElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveAccordionElementReducer, initialState);

    return (
        <ResponsiveAccordionElementContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveAccordionElementContext.Provider>
    );
};

export const useResponsiveAccordionElement = () => {
    const context = useContext(ResponsiveAccordionElementContext);
    if (!context) {
        throw new Error('useResponsiveAccordionElement must be used within a ResponsiveAccordionElementProvider');
    }
    return context;
};