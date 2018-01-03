import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicCarouselHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicCarouselHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicCarouselHookState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicCarouselHookContext = createContext<{
    state: DynamicCarouselHookState;
    dispatch: React.Dispatch<DynamicCarouselHookAction>;
} | undefined>(undefined);

const DynamicCarouselHookReducer = (state: DynamicCarouselHookState, action: DynamicCarouselHookAction): DynamicCarouselHookState => {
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

export const DynamicCarouselHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicCarouselHookReducer, initialState);

    return (
        <DynamicCarouselHookContext.Provider value={ state, dispatch }>
            {children}
        </DynamicCarouselHookContext.Provider>
    );
};

export const useDynamicCarouselHook = () => {
    const context = useContext(DynamicCarouselHookContext);
    if (!context) {
        throw new Error('useDynamicCarouselHook must be used within a DynamicCarouselHookProvider');
    }
    return context;
};