import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartFormViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartFormViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartFormViewState = {
    isLoading: false,
    data: null,
    error: null
};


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
const SmartFormViewContext = createContext<{
    state: SmartFormViewState;
    dispatch: React.Dispatch<SmartFormViewAction>;
} | undefined>(undefined);

const SmartFormViewReducer = (state: SmartFormViewState, action: SmartFormViewAction): SmartFormViewState => {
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

export const SmartFormViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartFormViewReducer, initialState);

    return (
        <SmartFormViewContext.Provider value={ state, dispatch }>
            {children}
        </SmartFormViewContext.Provider>
    );
};

export const useSmartFormView = () => {
    const context = useContext(SmartFormViewContext);
    if (!context) {
        throw new Error('useSmartFormView must be used within a SmartFormViewProvider');
    }
    return context;
};