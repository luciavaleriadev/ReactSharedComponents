import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartListContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartListContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartListContextState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartListContextContext = createContext<{
    state: SmartListContextState;
    dispatch: React.Dispatch<SmartListContextAction>;
} | undefined>(undefined);

const SmartListContextReducer = (state: SmartListContextState, action: SmartListContextAction): SmartListContextState => {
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

export const SmartListContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartListContextReducer, initialState);

    return (
        <SmartListContextContext.Provider value={ state, dispatch }>
            {children}
        </SmartListContextContext.Provider>
    );
};

export const useSmartListContext = () => {
    const context = useContext(SmartListContextContext);
    if (!context) {
        throw new Error('useSmartListContext must be used within a SmartListContextProvider');
    }
    return context;
};