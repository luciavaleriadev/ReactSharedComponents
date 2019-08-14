import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomListWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomListWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomListWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomListWrapperContext = createContext<{
    state: CustomListWrapperState;
    dispatch: React.Dispatch<CustomListWrapperAction>;
} | undefined>(undefined);

const CustomListWrapperReducer = (state: CustomListWrapperState, action: CustomListWrapperAction): CustomListWrapperState => {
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

export const CustomListWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomListWrapperReducer, initialState);

    return (
        <CustomListWrapperContext.Provider value={ state, dispatch }>
            {children}
        </CustomListWrapperContext.Provider>
    );
};

export const useCustomListWrapper = () => {
    const context = useContext(CustomListWrapperContext);
    if (!context) {
        throw new Error('useCustomListWrapper must be used within a CustomListWrapperProvider');
    }
    return context;
};