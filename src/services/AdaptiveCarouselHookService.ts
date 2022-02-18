import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleCardViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleCardViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleCardViewState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleCardViewContext = createContext<{
    state: FlexibleCardViewState;
    dispatch: React.Dispatch<FlexibleCardViewAction>;
} | undefined>(undefined);

const FlexibleCardViewReducer = (state: FlexibleCardViewState, action: FlexibleCardViewAction): FlexibleCardViewState => {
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

export const FlexibleCardViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleCardViewReducer, initialState);

    return (
        <FlexibleCardViewContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleCardViewContext.Provider>
    );
};

export const useFlexibleCardView = () => {
    const context = useContext(FlexibleCardViewContext);
    if (!context) {
        throw new Error('useFlexibleCardView must be used within a FlexibleCardViewProvider');
    }
    return context;
};