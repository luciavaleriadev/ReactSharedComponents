import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveMenuWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
}

interface AdaptiveMenuWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';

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
    payload?: any;
}

const initialState: AdaptiveMenuWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveMenuWrapperContext = createContext<{
    state: AdaptiveMenuWrapperState;
    dispatch: React.Dispatch<AdaptiveMenuWrapperAction>;
} | undefined>(undefined);

const AdaptiveMenuWrapperReducer = (state: AdaptiveMenuWrapperState, action: AdaptiveMenuWrapperAction): AdaptiveMenuWrapperState => {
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

export const AdaptiveMenuWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveMenuWrapperReducer, initialState);

    return (
        <AdaptiveMenuWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveMenuWrapperContext.Provider>
    );
};

export const useAdaptiveMenuWrapper = () => {
    const context = useContext(AdaptiveMenuWrapperContext);
    if (!context) {
        throw new Error('useAdaptiveMenuWrapper must be used within a AdaptiveMenuWrapperProvider');
    }
    return context;
};