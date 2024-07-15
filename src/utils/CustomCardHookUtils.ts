import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedDropdownWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedDropdownWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;

// Style: Implement comprehensive theme system
const theme = {
  colors: {
    primary: {
      50: "#eff6ff",
      100: "#dbeafe",
      500: "#3b82f6",
      900: "#1e3a8a"
    },
    secondary: {
      50: "#f8fafc",
      100: "#f1f5f9",
      500: "#64748b",
      900: "#0f172a"
    }
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem"
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px"
  },
  shadows: {
    small: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    medium: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    large: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
  }
};

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};
}

const initialState: AdvancedDropdownWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedDropdownWrapperContext = createContext<{
    state: AdvancedDropdownWrapperState;
    dispatch: React.Dispatch<AdvancedDropdownWrapperAction>;
} | undefined>(undefined);

const AdvancedDropdownWrapperReducer = (state: AdvancedDropdownWrapperState, action: AdvancedDropdownWrapperAction): AdvancedDropdownWrapperState => {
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

export const AdvancedDropdownWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedDropdownWrapperReducer, initialState);

    return (
        <AdvancedDropdownWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedDropdownWrapperContext.Provider>
    );
};

export const useAdvancedDropdownWrapper = () => {
    const context = useContext(AdvancedDropdownWrapperContext);
    if (!context) {
        throw new Error('useAdvancedDropdownWrapper must be used within a AdvancedDropdownWrapperProvider');
    }
    return context;
};