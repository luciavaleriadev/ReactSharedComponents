import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveMenuProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveMenuProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveMenuProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveMenuProviderContext = createContext<{
    state: InteractiveMenuProviderState;
    dispatch: React.Dispatch<InteractiveMenuProviderAction>;
} | undefined>(undefined);

const InteractiveMenuProviderReducer = (state: InteractiveMenuProviderState, action: InteractiveMenuProviderAction): InteractiveMenuProviderState => {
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

export const InteractiveMenuProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveMenuProviderReducer, initialState);

    return (
        <InteractiveMenuProviderContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveMenuProviderContext.Provider>
    );
};

export const useInteractiveMenuProvider = () => {
    const context = useContext(InteractiveMenuProviderContext);
    if (!context) {
        throw new Error('useInteractiveMenuProvider must be used within a InteractiveMenuProviderProvider');
    }
    return context;
};