import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomMenuElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomMenuElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomMenuElementState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomMenuElementContext = createContext<{
    state: CustomMenuElementState;
    dispatch: React.Dispatch<CustomMenuElementAction>;
} | undefined>(undefined);

const CustomMenuElementReducer = (state: CustomMenuElementState, action: CustomMenuElementAction): CustomMenuElementState => {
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

export const CustomMenuElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomMenuElementReducer, initialState);

    return (
        <CustomMenuElementContext.Provider value={ state, dispatch }>
            {children}
        </CustomMenuElementContext.Provider>
    );
};

export const useCustomMenuElement = () => {
    const context = useContext(CustomMenuElementContext);
    if (!context) {
        throw new Error('useCustomMenuElement must be used within a CustomMenuElementProvider');
    }
    return context;
};