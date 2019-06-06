import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartModalContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartModalContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartModalContextState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartModalContextContext = createContext<{
    state: SmartModalContextState;
    dispatch: React.Dispatch<SmartModalContextAction>;
} | undefined>(undefined);

const SmartModalContextReducer = (state: SmartModalContextState, action: SmartModalContextAction): SmartModalContextState => {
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

export const SmartModalContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartModalContextReducer, initialState);

    return (
        <SmartModalContextContext.Provider value={ state, dispatch }>
            {children}
        </SmartModalContextContext.Provider>
    );
};

export const useSmartModalContext = () => {
    const context = useContext(SmartModalContextContext);
    if (!context) {
        throw new Error('useSmartModalContext must be used within a SmartModalContextProvider');
    }
    return context;
};