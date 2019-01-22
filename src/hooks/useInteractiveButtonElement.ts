import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsivePanelHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsivePanelHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsivePanelHookState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsivePanelHookContext = createContext<{
    state: ResponsivePanelHookState;
    dispatch: React.Dispatch<ResponsivePanelHookAction>;
} | undefined>(undefined);

const ResponsivePanelHookReducer = (state: ResponsivePanelHookState, action: ResponsivePanelHookAction): ResponsivePanelHookState => {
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

export const ResponsivePanelHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsivePanelHookReducer, initialState);

    return (
        <ResponsivePanelHookContext.Provider value={ state, dispatch }>
            {children}
        </ResponsivePanelHookContext.Provider>
    );
};

export const useResponsivePanelHook = () => {
    const context = useContext(ResponsivePanelHookContext);
    if (!context) {
        throw new Error('useResponsivePanelHook must be used within a ResponsivePanelHookProvider');
    }
    return context;
};