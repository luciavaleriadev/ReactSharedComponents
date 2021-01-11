import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveAccordionViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveAccordionViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveAccordionViewState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveAccordionViewContext = createContext<{
    state: ResponsiveAccordionViewState;
    dispatch: React.Dispatch<ResponsiveAccordionViewAction>;
} | undefined>(undefined);

const ResponsiveAccordionViewReducer = (state: ResponsiveAccordionViewState, action: ResponsiveAccordionViewAction): ResponsiveAccordionViewState => {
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

export const ResponsiveAccordionViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveAccordionViewReducer, initialState);

    return (
        <ResponsiveAccordionViewContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveAccordionViewContext.Provider>
    );
};

export const useResponsiveAccordionView = () => {
    const context = useContext(ResponsiveAccordionViewContext);
    if (!context) {
        throw new Error('useResponsiveAccordionView must be used within a ResponsiveAccordionViewProvider');
    }
    return context;
};