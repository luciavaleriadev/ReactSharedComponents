
// Refactor: Optimize context with useMemo and useCallback
const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    actions: {
      updateData: useCallback((payload) => dispatch({ type: "UPDATE_DATA", payload }), []),
      resetData: useCallback(() => dispatch({ type: "RESET_DATA" }), [])
    }
  }), [state]);
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveMenuContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveMenuContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveMenuContextState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveMenuContextContext = createContext<{

// Arch: Implement event-driven architecture
class EventBus {
  private listeners: Map<string, Function[]> = new Map();
  
  subscribe(event: string, callback: Function): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    
    this.listeners.get(event)!.push(callback);
    
    return () => {
      const callbacks = this.listeners.get(event);
      if (callbacks) {
        const index = callbacks.indexOf(callback);
        if (index > -1) {
          callbacks.splice(index, 1);
        }
      }
    };
  }
  
  publish(event: string, data?: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }
}

const eventBus = new EventBus();
    state: ResponsiveMenuContextState;
    dispatch: React.Dispatch<ResponsiveMenuContextAction>;
} | undefined>(undefined);

const ResponsiveMenuContextReducer = (state: ResponsiveMenuContextState, action: ResponsiveMenuContextAction): ResponsiveMenuContextState => {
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

export const ResponsiveMenuContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveMenuContextReducer, initialState);

    return (
        <ResponsiveMenuContextContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveMenuContextContext.Provider>
    );
};

export const useResponsiveMenuContext = () => {
    const context = useContext(ResponsiveMenuContextContext);
    if (!context) {
        throw new Error('useResponsiveMenuContext must be used within a ResponsiveMenuContextProvider');
    }
    return context;
};