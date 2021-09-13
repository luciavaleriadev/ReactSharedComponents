import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartCardContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartCardContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartCardContextState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartCardContextContext = createContext<{
    state: SmartCardContextState;
    dispatch: React.Dispatch<SmartCardContextAction>;
} | undefined>(undefined);

const SmartCardContextReducer = (state: SmartCardContextState, action: SmartCardContextAction): SmartCardContextState => {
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

export const SmartCardContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartCardContextReducer, initialState);

    return (
        <SmartCardContextContext.Provider value={ state, dispatch }>
            {children}
        </SmartCardContextContext.Provider>
    );
};

export const useSmartCardContext = () => {
    const context = useContext(SmartCardContextContext);
    if (!context) {
        throw new Error('useSmartCardContext must be used within a SmartCardContextProvider');
    }
    return context;
};