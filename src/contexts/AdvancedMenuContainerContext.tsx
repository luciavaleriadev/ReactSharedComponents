import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomModalViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomModalViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomModalViewState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomModalViewContext = createContext<{
    state: CustomModalViewState;
    dispatch: React.Dispatch<CustomModalViewAction>;
} | undefined>(undefined);

const CustomModalViewReducer = (state: CustomModalViewState, action: CustomModalViewAction): CustomModalViewState => {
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

export const CustomModalViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomModalViewReducer, initialState);

    return (
        <CustomModalViewContext.Provider value={ state, dispatch }>
            {children}
        </CustomModalViewContext.Provider>
    );
};

export const useCustomModalView = () => {
    const context = useContext(CustomModalViewContext);
    if (!context) {
        throw new Error('useCustomModalView must be used within a CustomModalViewProvider');
    }
    return context;
};