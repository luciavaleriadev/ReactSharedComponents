import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicButtonContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicButtonContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicButtonContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicButtonContextContext = createContext<{
    state: DynamicButtonContextState;
    dispatch: React.Dispatch<DynamicButtonContextAction>;
} | undefined>(undefined);

const DynamicButtonContextReducer = (state: DynamicButtonContextState, action: DynamicButtonContextAction): DynamicButtonContextState => {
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

export const DynamicButtonContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicButtonContextReducer, initialState);

    return (
        <DynamicButtonContextContext.Provider value={ state, dispatch }>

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
            {children}
        </DynamicButtonContextContext.Provider>
    );
};

export const useDynamicButtonContext = () => {
    const context = useContext(DynamicButtonContextContext);
    if (!context) {
        throw new Error('useDynamicButtonContext must be used within a DynamicButtonContextProvider');
    }
    return context;
};