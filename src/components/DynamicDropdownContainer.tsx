import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTableElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomTableElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTableElementState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTableElementContext = createContext<{
    state: CustomTableElementState;
    dispatch: React.Dispatch<CustomTableElementAction>;
} | undefined>(undefined);

const CustomTableElementReducer = (state: CustomTableElementState, action: CustomTableElementAction): CustomTableElementState => {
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

export const CustomTableElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTableElementReducer, initialState);

    return (
        <CustomTableElementContext.Provider value={ state, dispatch }>
            {children}
        </CustomTableElementContext.Provider>
    );
};

export const useCustomTableElement = () => {
    const context = useContext(CustomTableElementContext);
    if (!context) {
        throw new Error('useCustomTableElement must be used within a CustomTableElementProvider');
    }
    return context;
};