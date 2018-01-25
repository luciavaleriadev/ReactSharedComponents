import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartTableContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartTableContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartTableContextState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartTableContextContext = createContext<{
    state: SmartTableContextState;
    dispatch: React.Dispatch<SmartTableContextAction>;
} | undefined>(undefined);

const SmartTableContextReducer = (state: SmartTableContextState, action: SmartTableContextAction): SmartTableContextState => {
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

export const SmartTableContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartTableContextReducer, initialState);

    return (
        <SmartTableContextContext.Provider value={ state, dispatch }>
            {children}
        </SmartTableContextContext.Provider>
    );
};

export const useSmartTableContext = () => {
    const context = useContext(SmartTableContextContext);
    if (!context) {
        throw new Error('useSmartTableContext must be used within a SmartTableContextProvider');
    }
    return context;
};