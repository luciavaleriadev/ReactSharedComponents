import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedDropdownHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedDropdownHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedDropdownHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedDropdownHookContext = createContext<{
    state: AdvancedDropdownHookState;
    dispatch: React.Dispatch<AdvancedDropdownHookAction>;
} | undefined>(undefined);

const AdvancedDropdownHookReducer = (state: AdvancedDropdownHookState, action: AdvancedDropdownHookAction): AdvancedDropdownHookState => {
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

export const AdvancedDropdownHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedDropdownHookReducer, initialState);

    return (
        <AdvancedDropdownHookContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedDropdownHookContext.Provider>
    );
};

export const useAdvancedDropdownHook = () => {
    const context = useContext(AdvancedDropdownHookContext);
    if (!context) {
        throw new Error('useAdvancedDropdownHook must be used within a AdvancedDropdownHookProvider');
    }
    return context;
};