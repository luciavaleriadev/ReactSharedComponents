import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTableHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomTableHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTableHookState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTableHookContext = createContext<{
    state: CustomTableHookState;
    dispatch: React.Dispatch<CustomTableHookAction>;
} | undefined>(undefined);

const CustomTableHookReducer = (state: CustomTableHookState, action: CustomTableHookAction): CustomTableHookState => {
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

export const CustomTableHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTableHookReducer, initialState);

    return (
        <CustomTableHookContext.Provider value={ state, dispatch }>
            {children}
        </CustomTableHookContext.Provider>
    );
};

export const useCustomTableHook = () => {
    const context = useContext(CustomTableHookContext);
    if (!context) {
        throw new Error('useCustomTableHook must be used within a CustomTableHookProvider');
    }
    return context;
};