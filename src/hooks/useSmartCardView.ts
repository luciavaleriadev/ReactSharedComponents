import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveDropdownHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveDropdownHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveDropdownHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveDropdownHookContext = createContext<{
    state: AdaptiveDropdownHookState;
    dispatch: React.Dispatch<AdaptiveDropdownHookAction>;
} | undefined>(undefined);

const AdaptiveDropdownHookReducer = (state: AdaptiveDropdownHookState, action: AdaptiveDropdownHookAction): AdaptiveDropdownHookState => {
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

export const AdaptiveDropdownHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveDropdownHookReducer, initialState);

    return (
        <AdaptiveDropdownHookContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveDropdownHookContext.Provider>
    );
};

export const useAdaptiveDropdownHook = () => {
    const context = useContext(AdaptiveDropdownHookContext);
    if (!context) {
        throw new Error('useAdaptiveDropdownHook must be used within a AdaptiveDropdownHookProvider');
    }
    return context;
};