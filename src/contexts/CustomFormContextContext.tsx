import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartMenuHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartMenuHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartMenuHookState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartMenuHookContext = createContext<{
    state: SmartMenuHookState;
    dispatch: React.Dispatch<SmartMenuHookAction>;
} | undefined>(undefined);

const SmartMenuHookReducer = (state: SmartMenuHookState, action: SmartMenuHookAction): SmartMenuHookState => {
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

export const SmartMenuHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartMenuHookReducer, initialState);

    return (
        <SmartMenuHookContext.Provider value={ state, dispatch }>
            {children}
        </SmartMenuHookContext.Provider>
    );
};

export const useSmartMenuHook = () => {
    const context = useContext(SmartMenuHookContext);
    if (!context) {
        throw new Error('useSmartMenuHook must be used within a SmartMenuHookProvider');
    }
    return context;
};