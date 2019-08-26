import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedMenuViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedMenuViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedMenuViewState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedMenuViewContext = createContext<{
    state: AdvancedMenuViewState;
    dispatch: React.Dispatch<AdvancedMenuViewAction>;
} | undefined>(undefined);

const AdvancedMenuViewReducer = (state: AdvancedMenuViewState, action: AdvancedMenuViewAction): AdvancedMenuViewState => {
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

export const AdvancedMenuViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedMenuViewReducer, initialState);

    return (
        <AdvancedMenuViewContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedMenuViewContext.Provider>
    );
};

export const useAdvancedMenuView = () => {
    const context = useContext(AdvancedMenuViewContext);
    if (!context) {
        throw new Error('useAdvancedMenuView must be used within a AdvancedMenuViewProvider');
    }
    return context;
};