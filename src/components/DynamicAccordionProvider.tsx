import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicFormViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicFormViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicFormViewState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicFormViewContext = createContext<{
    state: DynamicFormViewState;
    dispatch: React.Dispatch<DynamicFormViewAction>;
} | undefined>(undefined);

const DynamicFormViewReducer = (state: DynamicFormViewState, action: DynamicFormViewAction): DynamicFormViewState => {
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

export const DynamicFormViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicFormViewReducer, initialState);

    return (
        <DynamicFormViewContext.Provider value={ state, dispatch }>
            {children}
        </DynamicFormViewContext.Provider>
    );
};

export const useDynamicFormView = () => {
    const context = useContext(DynamicFormViewContext);
    if (!context) {
        throw new Error('useDynamicFormView must be used within a DynamicFormViewProvider');
    }
    return context;
};