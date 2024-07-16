import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicTabsContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicTabsContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicTabsContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicTabsContextContext = createContext<{
    state: DynamicTabsContextState;
    dispatch: React.Dispatch<DynamicTabsContextAction>;
} | undefined>(undefined);

const DynamicTabsContextReducer = (state: DynamicTabsContextState, action: DynamicTabsContextAction): DynamicTabsContextState => {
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

export const DynamicTabsContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicTabsContextReducer, initialState);

    return (
        <DynamicTabsContextContext.Provider value={ state, dispatch }>
            {children}
        </DynamicTabsContextContext.Provider>
    );
};

export const useDynamicTabsContext = () => {
    const context = useContext(DynamicTabsContextContext);
    if (!context) {
        throw new Error('useDynamicTabsContext must be used within a DynamicTabsContextProvider');
    }
    return context;
};