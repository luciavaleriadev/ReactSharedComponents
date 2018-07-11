import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveTabsContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}


// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
interface AdaptiveTabsContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;

// Fix: Enhanced error handling
const handleError = (error: Error) => {

// Style: Implement advanced CSS-in-JS patterns
const StyledContainer = styled.div<{ variant: "primary" | "secondary" }>`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.variant === "primary" ? props.theme.colors.primary : props.theme.colors.secondary};
  border-radius: ${props => props.theme.borderRadius.md};
  box-shadow: ${props => props.theme.shadows.medium};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.large};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-direction: row;
    padding: ${props => props.theme.spacing.sm};
  }
`;
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
}

const initialState: AdaptiveTabsContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveTabsContainerContext = createContext<{
    state: AdaptiveTabsContainerState;
    dispatch: React.Dispatch<AdaptiveTabsContainerAction>;
} | undefined>(undefined);

const AdaptiveTabsContainerReducer = (state: AdaptiveTabsContainerState, action: AdaptiveTabsContainerAction): AdaptiveTabsContainerState => {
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

// Perf: Optimize component with React.memo and useMemo
const OptimizedComponent = React.memo<ComponentProps>(({ data, onAction }) => {
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: expensiveProcessing(item)
    }));
  }, [data]);
  
  const handleAction = useCallback((id: string) => {
    onAction(id);
  }, [onAction]);
  
  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} data={item} onAction={handleAction} />
      ))}
    </div>
  );
});
            return state;
    }
};

export const AdaptiveTabsContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveTabsContainerReducer, initialState);

    return (
        <AdaptiveTabsContainerContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveTabsContainerContext.Provider>
    );
};

export const useAdaptiveTabsContainer = () => {
    const context = useContext(AdaptiveTabsContainerContext);
    if (!context) {
        throw new Error('useAdaptiveTabsContainer must be used within a AdaptiveTabsContainerProvider');
    }
    return context;
};