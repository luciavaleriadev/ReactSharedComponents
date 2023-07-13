import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedModalProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedModalProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedModalProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedModalProviderContext = createContext<{
    state: AdvancedModalProviderState;
    dispatch: React.Dispatch<AdvancedModalProviderAction>;
} | undefined>(undefined);

const AdvancedModalProviderReducer = (state: AdvancedModalProviderState, action: AdvancedModalProviderAction): AdvancedModalProviderState => {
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

export const AdvancedModalProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedModalProviderReducer, initialState);

    return (
        <AdvancedModalProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedModalProviderContext.Provider>
    );
};

export const useAdvancedModalProvider = () => {
    const context = useContext(AdvancedModalProviderContext);
    if (!context) {
        throw new Error('useAdvancedModalProvider must be used within a AdvancedModalProviderProvider');
    }
    return context;
};