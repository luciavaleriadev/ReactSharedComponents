import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleTabsContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleTabsContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleTabsContextState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleTabsContextContext = createContext<{
    state: FlexibleTabsContextState;
    dispatch: React.Dispatch<FlexibleTabsContextAction>;
} | undefined>(undefined);

const FlexibleTabsContextReducer = (state: FlexibleTabsContextState, action: FlexibleTabsContextAction): FlexibleTabsContextState => {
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

export const FlexibleTabsContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleTabsContextReducer, initialState);

    return (
        <FlexibleTabsContextContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleTabsContextContext.Provider>
    );
};

export const useFlexibleTabsContext = () => {
    const context = useContext(FlexibleTabsContextContext);
    if (!context) {
        throw new Error('useFlexibleTabsContext must be used within a FlexibleTabsContextProvider');
    }
    return context;
};