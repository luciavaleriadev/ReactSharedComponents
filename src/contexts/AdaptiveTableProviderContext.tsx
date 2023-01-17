import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsivePanelProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsivePanelProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsivePanelProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsivePanelProviderContext = createContext<{
    state: ResponsivePanelProviderState;
    dispatch: React.Dispatch<ResponsivePanelProviderAction>;
} | undefined>(undefined);

const ResponsivePanelProviderReducer = (state: ResponsivePanelProviderState, action: ResponsivePanelProviderAction): ResponsivePanelProviderState => {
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

export const ResponsivePanelProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsivePanelProviderReducer, initialState);

    return (
        <ResponsivePanelProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsivePanelProviderContext.Provider>
    );
};

export const useResponsivePanelProvider = () => {
    const context = useContext(ResponsivePanelProviderContext);
    if (!context) {
        throw new Error('useResponsivePanelProvider must be used within a ResponsivePanelProviderProvider');
    }
    return context;
};