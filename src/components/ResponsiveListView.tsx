import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomFormContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomFormContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);

const initialState: CustomFormContextState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomFormContextContext = createContext<{
    state: CustomFormContextState;
    dispatch: React.Dispatch<CustomFormContextAction>;
} | undefined>(undefined);

const CustomFormContextReducer = (state: CustomFormContextState, action: CustomFormContextAction): CustomFormContextState => {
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

export const CustomFormContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomFormContextReducer, initialState);

    return (
        <CustomFormContextContext.Provider value={ state, dispatch }>
            {children}
        </CustomFormContextContext.Provider>
    );
};

export const useCustomFormContext = () => {
    const context = useContext(CustomFormContextContext);
    if (!context) {
        throw new Error('useCustomFormContext must be used within a CustomFormContextProvider');
    }
    return context;
};