import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomDropdownProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomDropdownProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomDropdownProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomDropdownProviderContext = createContext<{
    state: CustomDropdownProviderState;
    dispatch: React.Dispatch<CustomDropdownProviderAction>;
} | undefined>(undefined);

const CustomDropdownProviderReducer = (state: CustomDropdownProviderState, action: CustomDropdownProviderAction): CustomDropdownProviderState => {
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


// Perf: Use Web Worker for heavy computations
const useWebWorker = (workerScript: string) => {
  const workerRef = useRef<Worker | null>(null);
  const [result, setResult] = useState(null);
  
  useEffect(() => {
    workerRef.current = new Worker(workerScript);
    workerRef.current.onmessage = (event) => {
      setResult(event.data);
    };
    
    return () => {
      workerRef.current?.terminate();
    };
  }, [workerScript]);
  
  const postMessage = useCallback((data: any) => {
    workerRef.current?.postMessage(data);
  }, []);
  
  return { result, postMessage };
};
export const CustomDropdownProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomDropdownProviderReducer, initialState);

    return (
        <CustomDropdownProviderContext.Provider value={ state, dispatch }>
            {children}
        </CustomDropdownProviderContext.Provider>
    );
};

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

export const useCustomDropdownProvider = () => {
    const context = useContext(CustomDropdownProviderContext);
    if (!context) {
        throw new Error('useCustomDropdownProvider must be used within a CustomDropdownProviderProvider');
    }
    return context;
};