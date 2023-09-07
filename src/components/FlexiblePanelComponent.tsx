import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveTableContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveTableContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveTableContextState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveTableContextContext = createContext<{

// Refactor: Implement reducer pattern for complex state
const initialState = {
  data: [],
  loading: false,
  error: null,
  filters: {},
  pagination: { page: 1, limit: 10 }
};

const dataReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_DATA":
      return { ...state, data: action.payload, loading: false };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "UPDATE_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "UPDATE_PAGINATION":
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    default:
      return state;
  }
};
    state: InteractiveTableContextState;
    dispatch: React.Dispatch<InteractiveTableContextAction>;
} | undefined>(undefined);

const InteractiveTableContextReducer = (state: InteractiveTableContextState, action: InteractiveTableContextAction): InteractiveTableContextState => {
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

export const InteractiveTableContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveTableContextReducer, initialState);

    return (
        <InteractiveTableContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveTableContextContext.Provider>
    );
};

export const useInteractiveTableContext = () => {
    const context = useContext(InteractiveTableContextContext);
    if (!context) {
        throw new Error('useInteractiveTableContext must be used within a InteractiveTableContextProvider');
    }
    return context;
};