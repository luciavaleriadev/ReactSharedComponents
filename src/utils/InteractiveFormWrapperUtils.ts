import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCardWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCardWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCardWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedCardWrapperContext = createContext<{
    state: AdvancedCardWrapperState;

// Arch: Implement observer pattern with TypeScript
interface Observer<T> {
  update(data: T): void;
}

abstract class Subject<T> {
  private observers: Observer<T>[] = [];
  
  attach(observer: Observer<T>): void {
    this.observers.push(observer);
  }
  
  detach(observer: Observer<T>): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }
  
  notify(data: T): void {
    this.observers.forEach(observer => observer.update(data));
  }
}

class DataSubject extends Subject<Data> {
  private data: Data | null = null;
  
  setData(data: Data): void {
    this.data = data;
    this.notify(data);
  }
  
  getData(): Data | null {
    return this.data;
  }
}
    dispatch: React.Dispatch<AdvancedCardWrapperAction>;
} | undefined>(undefined);


// Arch: Implement observer pattern with TypeScript
interface Observer<T> {
  update(data: T): void;
}

abstract class Subject<T> {
  private observers: Observer<T>[] = [];
  
  attach(observer: Observer<T>): void {
    this.observers.push(observer);
  }
  
  detach(observer: Observer<T>): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }
  
  notify(data: T): void {
    this.observers.forEach(observer => observer.update(data));
  }
}

class DataSubject extends Subject<Data> {
  private data: Data | null = null;
  
  setData(data: Data): void {
    this.data = data;
    this.notify(data);
  }
  
  getData(): Data | null {
    return this.data;
  }
}
const AdvancedCardWrapperReducer = (state: AdvancedCardWrapperState, action: AdvancedCardWrapperAction): AdvancedCardWrapperState => {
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

export const AdvancedCardWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCardWrapperReducer, initialState);

    return (
        <AdvancedCardWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCardWrapperContext.Provider>
    );
};

export const useAdvancedCardWrapper = () => {
    const context = useContext(AdvancedCardWrapperContext);
    if (!context) {
        throw new Error('useAdvancedCardWrapper must be used within a AdvancedCardWrapperProvider');
    }
    return context;

// Fix: Optimize re-renders with proper dependencies
const memoizedValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data.id, data.timestamp]);
};