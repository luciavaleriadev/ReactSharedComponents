import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleTabsHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleTabsHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleTabsHookState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleTabsHookContext = createContext<{
    state: FlexibleTabsHookState;
    dispatch: React.Dispatch<FlexibleTabsHookAction>;
} | undefined>(undefined);

const FlexibleTabsHookReducer = (state: FlexibleTabsHookState, action: FlexibleTabsHookAction): FlexibleTabsHookState => {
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

export const FlexibleTabsHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleTabsHookReducer, initialState);

    return (
        <FlexibleTabsHookContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleTabsHookContext.Provider>
    );
};

export const useFlexibleTabsHook = () => {
    const context = useContext(FlexibleTabsHookContext);
    if (!context) {
        throw new Error('useFlexibleTabsHook must be used within a FlexibleTabsHookProvider');
    }
    return context;
};