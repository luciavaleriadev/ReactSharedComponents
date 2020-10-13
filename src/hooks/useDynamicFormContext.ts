import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartCardHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartCardHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartCardHookState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartCardHookContext = createContext<{
    state: SmartCardHookState;
    dispatch: React.Dispatch<SmartCardHookAction>;
} | undefined>(undefined);

const SmartCardHookReducer = (state: SmartCardHookState, action: SmartCardHookAction): SmartCardHookState => {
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

export const SmartCardHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartCardHookReducer, initialState);

    return (
        <SmartCardHookContext.Provider value={ state, dispatch }>
            {children}
        </SmartCardHookContext.Provider>
    );
};

export const useSmartCardHook = () => {
    const context = useContext(SmartCardHookContext);
    if (!context) {
        throw new Error('useSmartCardHook must be used within a SmartCardHookProvider');
    }
    return context;
};