import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleCardContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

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

interface FlexibleCardContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleCardContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleCardContainerContext = createContext<{
    state: FlexibleCardContainerState;
    dispatch: React.Dispatch<FlexibleCardContainerAction>;
} | undefined>(undefined);

const FlexibleCardContainerReducer = (state: FlexibleCardContainerState, action: FlexibleCardContainerAction): FlexibleCardContainerState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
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

export const FlexibleCardContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleCardContainerReducer, initialState);

    return (
        <FlexibleCardContainerContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleCardContainerContext.Provider>
    );
};

export const useFlexibleCardContainer = () => {
    const context = useContext(FlexibleCardContainerContext);
    if (!context) {
        throw new Error('useFlexibleCardContainer must be used within a FlexibleCardContainerProvider');
    }
    return context;
};