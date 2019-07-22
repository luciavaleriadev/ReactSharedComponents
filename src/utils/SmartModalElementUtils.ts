import { useState, useEffect, useRef } from 'react';

export const useCustomTabsWrapper = (delay: number = 1000) => {
    const [isActive, setIsActive] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout>();

    const start = () => {
        setIsActive(true);
        timeoutRef.current = setTimeout(() => {
            setIsActive(false);
        }, delay);
    };

    const stop = () => {
        setIsActive(false);
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
    };

    useEffect(() => {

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
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return { isActive, start, stop };
};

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