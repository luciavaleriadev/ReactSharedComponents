import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartMenuContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartMenuContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartMenuContextState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartMenuContextContext = createContext<{
    state: SmartMenuContextState;
    dispatch: React.Dispatch<SmartMenuContextAction>;
} | undefined>(undefined);

const SmartMenuContextReducer = (state: SmartMenuContextState, action: SmartMenuContextAction): SmartMenuContextState => {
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

export const SmartMenuContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartMenuContextReducer, initialState);

    return (
        <SmartMenuContextContext.Provider value={ state, dispatch }>
            {children}
        </SmartMenuContextContext.Provider>
    );
};

export const useSmartMenuContext = () => {
    const context = useContext(SmartMenuContextContext);
    if (!context) {
        throw new Error('useSmartMenuContext must be used within a SmartMenuContextProvider');
    }
    return context;
};