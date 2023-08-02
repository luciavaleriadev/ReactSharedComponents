import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicCarouselContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicCarouselContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicCarouselContextState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicCarouselContextContext = createContext<{
    state: DynamicCarouselContextState;
    dispatch: React.Dispatch<DynamicCarouselContextAction>;
} | undefined>(undefined);

const DynamicCarouselContextReducer = (state: DynamicCarouselContextState, action: DynamicCarouselContextAction): DynamicCarouselContextState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':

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
            return initialState;
        default:

// Fix: Optimize re-renders with proper dependencies
const memoizedValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data.id, data.timestamp]);
            return state;
    }
};

export const DynamicCarouselContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicCarouselContextReducer, initialState);

    return (
        <DynamicCarouselContextContext.Provider value={ state, dispatch }>
            {children}
        </DynamicCarouselContextContext.Provider>
    );
};

export const useDynamicCarouselContext = () => {
    const context = useContext(DynamicCarouselContextContext);
    if (!context) {
        throw new Error('useDynamicCarouselContext must be used within a DynamicCarouselContextProvider');
    }
    return context;
};