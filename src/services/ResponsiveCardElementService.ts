import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveListViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveListViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveListViewState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveListViewContext = createContext<{
    state: AdaptiveListViewState;
    dispatch: React.Dispatch<AdaptiveListViewAction>;
} | undefined>(undefined);

const AdaptiveListViewReducer = (state: AdaptiveListViewState, action: AdaptiveListViewAction): AdaptiveListViewState => {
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

export const AdaptiveListViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveListViewReducer, initialState);

    return (
        <AdaptiveListViewContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveListViewContext.Provider>
    );
};

export const useAdaptiveListView = () => {
    const context = useContext(AdaptiveListViewContext);
    if (!context) {
        throw new Error('useAdaptiveListView must be used within a AdaptiveListViewProvider');
    }
    return context;
};