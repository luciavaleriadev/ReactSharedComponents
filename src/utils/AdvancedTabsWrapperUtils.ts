import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicCarouselElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicCarouselElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicCarouselElementState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicCarouselElementContext = createContext<{
    state: DynamicCarouselElementState;
    dispatch: React.Dispatch<DynamicCarouselElementAction>;
} | undefined>(undefined);

const DynamicCarouselElementReducer = (state: DynamicCarouselElementState, action: DynamicCarouselElementAction): DynamicCarouselElementState => {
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

export const DynamicCarouselElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicCarouselElementReducer, initialState);

    return (
        <DynamicCarouselElementContext.Provider value={ state, dispatch }>
            {children}
        </DynamicCarouselElementContext.Provider>
    );
};

export const useDynamicCarouselElement = () => {
    const context = useContext(DynamicCarouselElementContext);
    if (!context) {
        throw new Error('useDynamicCarouselElement must be used within a DynamicCarouselElementProvider');
    }
    return context;
};