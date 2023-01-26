import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomCarouselElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomCarouselElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomCarouselElementState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomCarouselElementContext = createContext<{
    state: CustomCarouselElementState;
    dispatch: React.Dispatch<CustomCarouselElementAction>;
} | undefined>(undefined);

const CustomCarouselElementReducer = (state: CustomCarouselElementState, action: CustomCarouselElementAction): CustomCarouselElementState => {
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

export const CustomCarouselElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomCarouselElementReducer, initialState);

    return (
        <CustomCarouselElementContext.Provider value={ state, dispatch }>
            {children}
        </CustomCarouselElementContext.Provider>
    );
};

export const useCustomCarouselElement = () => {
    const context = useContext(CustomCarouselElementContext);
    if (!context) {
        throw new Error('useCustomCarouselElement must be used within a CustomCarouselElementProvider');
    }
    return context;
};