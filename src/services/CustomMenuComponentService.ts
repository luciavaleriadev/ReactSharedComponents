import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedMenuContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedMenuContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedMenuContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedMenuContextContext = createContext<{
    state: AdvancedMenuContextState;
    dispatch: React.Dispatch<AdvancedMenuContextAction>;
} | undefined>(undefined);

const AdvancedMenuContextReducer = (state: AdvancedMenuContextState, action: AdvancedMenuContextAction): AdvancedMenuContextState => {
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

export const AdvancedMenuContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedMenuContextReducer, initialState);

    return (
        <AdvancedMenuContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedMenuContextContext.Provider>
    );
};

export const useAdvancedMenuContext = () => {
    const context = useContext(AdvancedMenuContextContext);
    if (!context) {
        throw new Error('useAdvancedMenuContext must be used within a AdvancedMenuContextProvider');
    }
    return context;
};