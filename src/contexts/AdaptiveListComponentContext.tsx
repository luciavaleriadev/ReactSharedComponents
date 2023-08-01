import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveCarouselContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveCarouselContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveCarouselContextState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveCarouselContextContext = createContext<{
    state: InteractiveCarouselContextState;
    dispatch: React.Dispatch<InteractiveCarouselContextAction>;
} | undefined>(undefined);

const InteractiveCarouselContextReducer = (state: InteractiveCarouselContextState, action: InteractiveCarouselContextAction): InteractiveCarouselContextState => {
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

export const InteractiveCarouselContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveCarouselContextReducer, initialState);

    return (
        <InteractiveCarouselContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveCarouselContextContext.Provider>
    );
};

export const useInteractiveCarouselContext = () => {
    const context = useContext(InteractiveCarouselContextContext);
    if (!context) {
        throw new Error('useInteractiveCarouselContext must be used within a InteractiveCarouselContextProvider');
    }
    return context;
};