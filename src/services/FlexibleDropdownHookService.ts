import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleFormElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleFormElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleFormElementState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleFormElementContext = createContext<{
    state: FlexibleFormElementState;
    dispatch: React.Dispatch<FlexibleFormElementAction>;
} | undefined>(undefined);

const FlexibleFormElementReducer = (state: FlexibleFormElementState, action: FlexibleFormElementAction): FlexibleFormElementState => {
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

export const FlexibleFormElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleFormElementReducer, initialState);

    return (
        <FlexibleFormElementContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleFormElementContext.Provider>
    );
};

export const useFlexibleFormElement = () => {
    const context = useContext(FlexibleFormElementContext);
    if (!context) {
        throw new Error('useFlexibleFormElement must be used within a FlexibleFormElementProvider');
    }
    return context;
};