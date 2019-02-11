import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartModalElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartModalElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartModalElementState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartModalElementContext = createContext<{
    state: SmartModalElementState;
    dispatch: React.Dispatch<SmartModalElementAction>;
} | undefined>(undefined);

const SmartModalElementReducer = (state: SmartModalElementState, action: SmartModalElementAction): SmartModalElementState => {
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

export const SmartModalElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartModalElementReducer, initialState);

    return (
        <SmartModalElementContext.Provider value={ state, dispatch }>
            {children}
        </SmartModalElementContext.Provider>
    );
};

export const useSmartModalElement = () => {
    const context = useContext(SmartModalElementContext);
    if (!context) {
        throw new Error('useSmartModalElement must be used within a SmartModalElementProvider');
    }
    return context;
};