import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleTabsProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleTabsProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleTabsProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleTabsProviderContext = createContext<{
    state: FlexibleTabsProviderState;
    dispatch: React.Dispatch<FlexibleTabsProviderAction>;
} | undefined>(undefined);

const FlexibleTabsProviderReducer = (state: FlexibleTabsProviderState, action: FlexibleTabsProviderAction): FlexibleTabsProviderState => {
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

export const FlexibleTabsProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleTabsProviderReducer, initialState);

    return (
        <FlexibleTabsProviderContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleTabsProviderContext.Provider>
    );
};

export const useFlexibleTabsProvider = () => {
    const context = useContext(FlexibleTabsProviderContext);
    if (!context) {
        throw new Error('useFlexibleTabsProvider must be used within a FlexibleTabsProviderProvider');
    }
    return context;
};