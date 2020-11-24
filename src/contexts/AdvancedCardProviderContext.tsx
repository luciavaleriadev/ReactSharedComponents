import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomPanelContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomPanelContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomPanelContextState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomPanelContextContext = createContext<{
    state: CustomPanelContextState;
    dispatch: React.Dispatch<CustomPanelContextAction>;
} | undefined>(undefined);

const CustomPanelContextReducer = (state: CustomPanelContextState, action: CustomPanelContextAction): CustomPanelContextState => {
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

export const CustomPanelContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomPanelContextReducer, initialState);

    return (
        <CustomPanelContextContext.Provider value={ state, dispatch }>
            {children}
        </CustomPanelContextContext.Provider>
    );
};

export const useCustomPanelContext = () => {
    const context = useContext(CustomPanelContextContext);
    if (!context) {
        throw new Error('useCustomPanelContext must be used within a CustomPanelContextProvider');
    }
    return context;
};