import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartCarouselElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartCarouselElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartCarouselElementState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartCarouselElementContext = createContext<{
    state: SmartCarouselElementState;
    dispatch: React.Dispatch<SmartCarouselElementAction>;
} | undefined>(undefined);

const SmartCarouselElementReducer = (state: SmartCarouselElementState, action: SmartCarouselElementAction): SmartCarouselElementState => {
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

export const SmartCarouselElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartCarouselElementReducer, initialState);

    return (
        <SmartCarouselElementContext.Provider value={ state, dispatch }>
            {children}
        </SmartCarouselElementContext.Provider>
    );
};

export const useSmartCarouselElement = () => {
    const context = useContext(SmartCarouselElementContext);
    if (!context) {
        throw new Error('useSmartCarouselElement must be used within a SmartCarouselElementProvider');
    }
    return context;
};