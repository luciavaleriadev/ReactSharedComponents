import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartFormHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartFormHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartFormHookState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartFormHookContext = createContext<{
    state: SmartFormHookState;
    dispatch: React.Dispatch<SmartFormHookAction>;
} | undefined>(undefined);

const SmartFormHookReducer = (state: SmartFormHookState, action: SmartFormHookAction): SmartFormHookState => {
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

export const SmartFormHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartFormHookReducer, initialState);

    return (
        <SmartFormHookContext.Provider value={ state, dispatch }>
            {children}
        </SmartFormHookContext.Provider>
    );
};

export const useSmartFormHook = () => {
    const context = useContext(SmartFormHookContext);
    if (!context) {
        throw new Error('useSmartFormHook must be used within a SmartFormHookProvider');
    }
    return context;
};