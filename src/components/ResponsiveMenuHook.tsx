import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartFormContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartFormContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartFormContextState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartFormContextContext = createContext<{
    state: SmartFormContextState;
    dispatch: React.Dispatch<SmartFormContextAction>;
} | undefined>(undefined);

const SmartFormContextReducer = (state: SmartFormContextState, action: SmartFormContextAction): SmartFormContextState => {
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

export const SmartFormContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartFormContextReducer, initialState);

    return (
        <SmartFormContextContext.Provider value={ state, dispatch }>
            {children}
        </SmartFormContextContext.Provider>
    );
};

export const useSmartFormContext = () => {
    const context = useContext(SmartFormContextContext);
    if (!context) {
        throw new Error('useSmartFormContext must be used within a SmartFormContextProvider');
    }
    return context;
};