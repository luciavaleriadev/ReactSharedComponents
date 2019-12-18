import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveTabsProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveTabsProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveTabsProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveTabsProviderContext = createContext<{
    state: AdaptiveTabsProviderState;
    dispatch: React.Dispatch<AdaptiveTabsProviderAction>;
} | undefined>(undefined);

const AdaptiveTabsProviderReducer = (state: AdaptiveTabsProviderState, action: AdaptiveTabsProviderAction): AdaptiveTabsProviderState => {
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

export const AdaptiveTabsProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveTabsProviderReducer, initialState);

    return (
        <AdaptiveTabsProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveTabsProviderContext.Provider>
    );
};

export const useAdaptiveTabsProvider = () => {
    const context = useContext(AdaptiveTabsProviderContext);
    if (!context) {
        throw new Error('useAdaptiveTabsProvider must be used within a AdaptiveTabsProviderProvider');
    }
    return context;
};