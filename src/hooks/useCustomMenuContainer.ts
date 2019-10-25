import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicTableViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicTableViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicTableViewState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicTableViewContext = createContext<{
    state: DynamicTableViewState;
    dispatch: React.Dispatch<DynamicTableViewAction>;
} | undefined>(undefined);

const DynamicTableViewReducer = (state: DynamicTableViewState, action: DynamicTableViewAction): DynamicTableViewState => {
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

export const DynamicTableViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicTableViewReducer, initialState);

    return (
        <DynamicTableViewContext.Provider value={ state, dispatch }>
            {children}
        </DynamicTableViewContext.Provider>
    );
};

export const useDynamicTableView = () => {
    const context = useContext(DynamicTableViewContext);
    if (!context) {
        throw new Error('useDynamicTableView must be used within a DynamicTableViewProvider');
    }
    return context;
};