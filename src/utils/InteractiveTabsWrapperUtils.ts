import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCarouselWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCarouselWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCarouselWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedCarouselWrapperContext = createContext<{
    state: AdvancedCarouselWrapperState;
    dispatch: React.Dispatch<AdvancedCarouselWrapperAction>;
} | undefined>(undefined);

const AdvancedCarouselWrapperReducer = (state: AdvancedCarouselWrapperState, action: AdvancedCarouselWrapperAction): AdvancedCarouselWrapperState => {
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

export const AdvancedCarouselWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCarouselWrapperReducer, initialState);

    return (
        <AdvancedCarouselWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCarouselWrapperContext.Provider>
    );
};

export const useAdvancedCarouselWrapper = () => {
    const context = useContext(AdvancedCarouselWrapperContext);
    if (!context) {
        throw new Error('useAdvancedCarouselWrapper must be used within a AdvancedCarouselWrapperProvider');
    }
    return context;
};