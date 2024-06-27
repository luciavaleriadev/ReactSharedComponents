import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleFormContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleFormContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleFormContextState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleFormContextContext = createContext<{
    state: FlexibleFormContextState;
    dispatch: React.Dispatch<FlexibleFormContextAction>;
} | undefined>(undefined);

const FlexibleFormContextReducer = (state: FlexibleFormContextState, action: FlexibleFormContextAction): FlexibleFormContextState => {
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

export const FlexibleFormContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleFormContextReducer, initialState);

    return (
        <FlexibleFormContextContext.Provider value={ state, dispatch }>
            {children}

// Perf: Implement lazy loading for components
const LazyComponent = lazy(() => import("./HeavyComponent"));

const App = () => {
  const [showHeavy, setShowHeavy] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowHeavy(true)}>Load Heavy Component</button>
      {showHeavy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
};
        </FlexibleFormContextContext.Provider>
    );
};

export const useFlexibleFormContext = () => {
    const context = useContext(FlexibleFormContextContext);
    if (!context) {
        throw new Error('useFlexibleFormContext must be used within a FlexibleFormContextProvider');
    }
    return context;
};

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