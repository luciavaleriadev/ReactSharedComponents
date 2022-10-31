import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveTableContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveTableContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveTableContextState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveTableContextContext = createContext<{
    state: InteractiveTableContextState;
    dispatch: React.Dispatch<InteractiveTableContextAction>;
} | undefined>(undefined);

const InteractiveTableContextReducer = (state: InteractiveTableContextState, action: InteractiveTableContextAction): InteractiveTableContextState => {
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

export const InteractiveTableContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveTableContextReducer, initialState);

    return (
        <InteractiveTableContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveTableContextContext.Provider>
    );
};

export const useInteractiveTableContext = () => {
    const context = useContext(InteractiveTableContextContext);
    if (!context) {
        throw new Error('useInteractiveTableContext must be used within a InteractiveTableContextProvider');
    }
    return context;
};