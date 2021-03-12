import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomModalHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomModalHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomModalHookState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomModalHookContext = createContext<{
    state: CustomModalHookState;
    dispatch: React.Dispatch<CustomModalHookAction>;
} | undefined>(undefined);

const CustomModalHookReducer = (state: CustomModalHookState, action: CustomModalHookAction): CustomModalHookState => {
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

export const CustomModalHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomModalHookReducer, initialState);

    return (
        <CustomModalHookContext.Provider value={ state, dispatch }>
            {children}
        </CustomModalHookContext.Provider>
    );
};

export const useCustomModalHook = () => {
    const context = useContext(CustomModalHookContext);
    if (!context) {
        throw new Error('useCustomModalHook must be used within a CustomModalHookProvider');
    }
    return context;
};