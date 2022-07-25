import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedListHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedListHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedListHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedListHookContext = createContext<{
    state: AdvancedListHookState;
    dispatch: React.Dispatch<AdvancedListHookAction>;
} | undefined>(undefined);

const AdvancedListHookReducer = (state: AdvancedListHookState, action: AdvancedListHookAction): AdvancedListHookState => {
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

export const AdvancedListHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedListHookReducer, initialState);

    return (
        <AdvancedListHookContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedListHookContext.Provider>
    );
};

export const useAdvancedListHook = () => {
    const context = useContext(AdvancedListHookContext);
    if (!context) {
        throw new Error('useAdvancedListHook must be used within a AdvancedListHookProvider');
    }
    return context;
};