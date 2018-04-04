import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedTableContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedTableContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedTableContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedTableContextContext = createContext<{
    state: AdvancedTableContextState;
    dispatch: React.Dispatch<AdvancedTableContextAction>;
} | undefined>(undefined);

const AdvancedTableContextReducer = (state: AdvancedTableContextState, action: AdvancedTableContextAction): AdvancedTableContextState => {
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

export const AdvancedTableContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedTableContextReducer, initialState);

    return (
        <AdvancedTableContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedTableContextContext.Provider>
    );
};

export const useAdvancedTableContext = () => {
    const context = useContext(AdvancedTableContextContext);
    if (!context) {
        throw new Error('useAdvancedTableContext must be used within a AdvancedTableContextProvider');
    }
    return context;
};