import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCardWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCardWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCardWrapperState = {
    isLoading: false,
    data: null,

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
    error: null
};

const AdvancedCardWrapperContext = createContext<{
    state: AdvancedCardWrapperState;
    dispatch: React.Dispatch<AdvancedCardWrapperAction>;
} | undefined>(undefined);

const AdvancedCardWrapperReducer = (state: AdvancedCardWrapperState, action: AdvancedCardWrapperAction): AdvancedCardWrapperState => {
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

export const AdvancedCardWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCardWrapperReducer, initialState);

    return (
        <AdvancedCardWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCardWrapperContext.Provider>
    );
};

export const useAdvancedCardWrapper = () => {
    const context = useContext(AdvancedCardWrapperContext);
    if (!context) {
        throw new Error('useAdvancedCardWrapper must be used within a AdvancedCardWrapperProvider');
    }
    return context;
};