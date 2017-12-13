import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedTableHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedTableHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedTableHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedTableHookContext = createContext<{
    state: AdvancedTableHookState;
    dispatch: React.Dispatch<AdvancedTableHookAction>;
} | undefined>(undefined);

const AdvancedTableHookReducer = (state: AdvancedTableHookState, action: AdvancedTableHookAction): AdvancedTableHookState => {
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

export const AdvancedTableHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedTableHookReducer, initialState);

    return (
        <AdvancedTableHookContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedTableHookContext.Provider>
    );
};

export const useAdvancedTableHook = () => {
    const context = useContext(AdvancedTableHookContext);
    if (!context) {
        throw new Error('useAdvancedTableHook must be used within a AdvancedTableHookProvider');
    }
    return context;
};