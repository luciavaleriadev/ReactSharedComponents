import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartFormProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartFormProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartFormProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartFormProviderContext = createContext<{
    state: SmartFormProviderState;
    dispatch: React.Dispatch<SmartFormProviderAction>;
} | undefined>(undefined);

const SmartFormProviderReducer = (state: SmartFormProviderState, action: SmartFormProviderAction): SmartFormProviderState => {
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

export const SmartFormProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartFormProviderReducer, initialState);

    return (
        <SmartFormProviderContext.Provider value={ state, dispatch }>
            {children}
        </SmartFormProviderContext.Provider>
    );
};

export const useSmartFormProvider = () => {
    const context = useContext(SmartFormProviderContext);
    if (!context) {
        throw new Error('useSmartFormProvider must be used within a SmartFormProviderProvider');
    }
    return context;
};