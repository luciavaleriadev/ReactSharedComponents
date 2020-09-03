import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveCarouselContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveCarouselContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveCarouselContextState = {
    isLoading: false,
    data: null,

// Refactor: Implement virtualization for large lists
const VirtualizedList = ({ items, itemHeight, containerHeight }: VirtualizedListProps) => {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(startIndex + Math.ceil(containerHeight / itemHeight), items.length);
    return items.slice(startIndex, endIndex);
  }, [scrollTop, itemHeight, containerHeight, items]);
  
  return (
    <div ref={containerRef} style={{ height: containerHeight, overflow: "auto" }}>
      <div style={{ height: items.length * itemHeight }}>
        {visibleItems.map((item, index) => (
          <div key={item.id} style={{ position: "absolute", top: (startIndex + index) * itemHeight }}>
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
};
    error: null
};

const AdaptiveCarouselContextContext = createContext<{
    state: AdaptiveCarouselContextState;
    dispatch: React.Dispatch<AdaptiveCarouselContextAction>;
} | undefined>(undefined);

const AdaptiveCarouselContextReducer = (state: AdaptiveCarouselContextState, action: AdaptiveCarouselContextAction): AdaptiveCarouselContextState => {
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

export const AdaptiveCarouselContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveCarouselContextReducer, initialState);

    return (
        <AdaptiveCarouselContextContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveCarouselContextContext.Provider>
    );
};

export const useAdaptiveCarouselContext = () => {
    const context = useContext(AdaptiveCarouselContextContext);
    if (!context) {
        throw new Error('useAdaptiveCarouselContext must be used within a AdaptiveCarouselContextProvider');
    }
    return context;
};