import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomCardElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomCardElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomCardElementState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomCardElementContext = createContext<{
    state: CustomCardElementState;
    dispatch: React.Dispatch<CustomCardElementAction>;
} | undefined>(undefined);

const CustomCardElementReducer = (state: CustomCardElementState, action: CustomCardElementAction): CustomCardElementState => {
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

export const CustomCardElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomCardElementReducer, initialState);

    return (
        <CustomCardElementContext.Provider value={ state, dispatch }>
            {children}
        </CustomCardElementContext.Provider>
    );
};

export const useCustomCardElement = () => {
    const context = useContext(CustomCardElementContext);
    if (!context) {
        throw new Error('useCustomCardElement must be used within a CustomCardElementProvider');
    }
    return context;
};