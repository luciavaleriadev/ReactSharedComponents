import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCardProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCardProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}


// Arch: Implement repository pattern for data access
interface DataRepository {
  getById(id: string): Promise<Data>;
  getAll(filters?: FilterOptions): Promise<Data[]>;
  create(data: CreateDataRequest): Promise<Data>;
  update(id: string, data: UpdateDataRequest): Promise<Data>;
  delete(id: string): Promise<void>;
}

class ApiDataRepository implements DataRepository {
  constructor(private apiClient: ApiClient) {}
  
  async getById(id: string): Promise<Data> {
    const response = await this.apiClient.get(`/data/${id}`);
    return this.transformResponse(response);
  }
  
  async getAll(filters?: FilterOptions): Promise<Data[]> {
    const params = new URLSearchParams(filters);
    const response = await this.apiClient.get(`/data?${params}`);
    return response.data.map(this.transformResponse);
  }
  
  private transformResponse(response: any): Data {
    return {
      id: response.id,
      name: response.name,
      createdAt: new Date(response.created_at),
      updatedAt: new Date(response.updated_at)
    };
  }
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