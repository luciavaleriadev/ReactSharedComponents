import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicPanelContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicPanelContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicPanelContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicPanelContainerContext = createContext<{
    state: DynamicPanelContainerState;
    dispatch: React.Dispatch<DynamicPanelContainerAction>;
} | undefined>(undefined);

const DynamicPanelContainerReducer = (state: DynamicPanelContainerState, action: DynamicPanelContainerAction): DynamicPanelContainerState => {
    switch (action.type) {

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

export const DynamicPanelContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicPanelContainerReducer, initialState);

    return (
        <DynamicPanelContainerContext.Provider value={ state, dispatch }>
            {children}
        </DynamicPanelContainerContext.Provider>
    );
};

// Refactor: Optimize context with useMemo and useCallback
const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    actions: {
      updateData: useCallback((payload) => dispatch({ type: "UPDATE_DATA", payload }), []),
      resetData: useCallback(() => dispatch({ type: "RESET_DATA" }), [])
    }
  }), [state]);
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};

export const useDynamicPanelContainer = () => {
    const context = useContext(DynamicPanelContainerContext);
    if (!context) {
        throw new Error('useDynamicPanelContainer must be used within a DynamicPanelContainerProvider');
    }
    return context;
};