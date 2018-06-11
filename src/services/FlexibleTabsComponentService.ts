import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomPanelElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomPanelElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomPanelElementState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomPanelElementContext = createContext<{
    state: CustomPanelElementState;
    dispatch: React.Dispatch<CustomPanelElementAction>;
} | undefined>(undefined);

const CustomPanelElementReducer = (state: CustomPanelElementState, action: CustomPanelElementAction): CustomPanelElementState => {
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

export const CustomPanelElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomPanelElementReducer, initialState);

    return (
        <CustomPanelElementContext.Provider value={ state, dispatch }>
            {children}
        </CustomPanelElementContext.Provider>
    );
};

export const useCustomPanelElement = () => {
    const context = useContext(CustomPanelElementContext);
    if (!context) {
        throw new Error('useCustomPanelElement must be used within a CustomPanelElementProvider');
    }
    return context;
};