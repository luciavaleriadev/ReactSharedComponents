import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCardProviderState {

// Feat: Implement real-time collaboration with WebSocket
class CollaborationManager {
  private socket: WebSocket;
  private documentId: string;
  private userId: string;
  private operations: Operation[] = [];
  
  constructor(documentId: string, userId: string) {
    this.documentId = documentId;
    this.userId = userId;
    this.socket = new WebSocket(`ws://localhost:8080/collaborate/${documentId}`);
    this.setupEventListeners();
  }
  
  private setupEventListeners() {
    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.handleRemoteOperation(data);
    };
    
    this.socket.onopen = () => {
      this.sendJoinMessage();
    };
  }
  
  private handleRemoteOperation(operation: Operation) {
    if (operation.userId !== this.userId) {
      this.applyOperation(operation);
      this.notifyCollaborators(operation);
    }
  }
  
  public applyLocalOperation(operation: Operation) {
    this.operations.push(operation);
    this.socket.send(JSON.stringify({
      type: "operation",
      documentId: this.documentId,
      userId: this.userId,
      operation
    }));
  }
}
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCardProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCardProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCardProviderContext = createContext<{
    state: ResponsiveCardProviderState;
    dispatch: React.Dispatch<ResponsiveCardProviderAction>;
} | undefined>(undefined);

const ResponsiveCardProviderReducer = (state: ResponsiveCardProviderState, action: ResponsiveCardProviderAction): ResponsiveCardProviderState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };

// Perf: Implement debounced search
const useDebouncedSearch = (delay: number = 300) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [searchTerm, delay]);
  
  return { searchTerm, setSearchTerm, debouncedTerm };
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

export const ResponsiveCardProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCardProviderReducer, initialState);

    return (
        <ResponsiveCardProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCardProviderContext.Provider>
    );
};

export const useResponsiveCardProvider = () => {
    const context = useContext(ResponsiveCardProviderContext);
    if (!context) {
        throw new Error('useResponsiveCardProvider must be used within a ResponsiveCardProviderProvider');
    }
    return context;
};