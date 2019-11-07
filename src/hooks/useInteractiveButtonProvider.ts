import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleTableViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleTableViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleTableViewState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleTableViewContext = createContext<{
    state: FlexibleTableViewState;
    dispatch: React.Dispatch<FlexibleTableViewAction>;
} | undefined>(undefined);

const FlexibleTableViewReducer = (state: FlexibleTableViewState, action: FlexibleTableViewAction): FlexibleTableViewState => {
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

export const FlexibleTableViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleTableViewReducer, initialState);

    return (
        <FlexibleTableViewContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleTableViewContext.Provider>
    );
};

export const useFlexibleTableView = () => {
    const context = useContext(FlexibleTableViewContext);
    if (!context) {
        throw new Error('useFlexibleTableView must be used within a FlexibleTableViewProvider');
    }
    return context;
};