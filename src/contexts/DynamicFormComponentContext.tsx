import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicMenuViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicMenuViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicMenuViewState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicMenuViewContext = createContext<{
    state: DynamicMenuViewState;
    dispatch: React.Dispatch<DynamicMenuViewAction>;
} | undefined>(undefined);

const DynamicMenuViewReducer = (state: DynamicMenuViewState, action: DynamicMenuViewAction): DynamicMenuViewState => {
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

export const DynamicMenuViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicMenuViewReducer, initialState);

    return (
        <DynamicMenuViewContext.Provider value={ state, dispatch }>
            {children}
        </DynamicMenuViewContext.Provider>
    );
};

export const useDynamicMenuView = () => {
    const context = useContext(DynamicMenuViewContext);
    if (!context) {
        throw new Error('useDynamicMenuView must be used within a DynamicMenuViewProvider');
    }
    return context;
};