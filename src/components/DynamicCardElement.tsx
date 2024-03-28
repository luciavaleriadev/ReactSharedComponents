import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicListContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicListContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicListContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicListContextContext = createContext<{
    state: DynamicListContextState;
    dispatch: React.Dispatch<DynamicListContextAction>;
} | undefined>(undefined);

const DynamicListContextReducer = (state: DynamicListContextState, action: DynamicListContextAction): DynamicListContextState => {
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

export const DynamicListContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicListContextReducer, initialState);

    return (
        <DynamicListContextContext.Provider value={ state, dispatch }>
            {children}
        </DynamicListContextContext.Provider>
    );
};

export const useDynamicListContext = () => {
    const context = useContext(DynamicListContextContext);
    if (!context) {
        throw new Error('useDynamicListContext must be used within a DynamicListContextProvider');
    }
    return context;
};