import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomCarouselContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomCarouselContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomCarouselContextState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomCarouselContextContext = createContext<{
    state: CustomCarouselContextState;
    dispatch: React.Dispatch<CustomCarouselContextAction>;
} | undefined>(undefined);

const CustomCarouselContextReducer = (state: CustomCarouselContextState, action: CustomCarouselContextAction): CustomCarouselContextState => {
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

export const CustomCarouselContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomCarouselContextReducer, initialState);

    return (
        <CustomCarouselContextContext.Provider value={ state, dispatch }>
            {children}
        </CustomCarouselContextContext.Provider>
    );
};

export const useCustomCarouselContext = () => {
    const context = useContext(CustomCarouselContextContext);
    if (!context) {
        throw new Error('useCustomCarouselContext must be used within a CustomCarouselContextProvider');
    }
    return context;
};