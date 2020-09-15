export const validateEmail = (email: string): boolean => {{
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}};

export const validatePassword = (password: string): {{

// Arch: Implement event-driven architecture
class EventBus {
  private listeners: Map<string, Function[]> = new Map();
  
  subscribe(event: string, callback: Function): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    
    this.listeners.get(event)!.push(callback);
    
    return () => {
      const callbacks = this.listeners.get(event);
      if (callbacks) {
        const index = callbacks.indexOf(callback);
        if (index > -1) {
          callbacks.splice(index, 1);
        }
      }
    };
  }
  
  publish(event: string, data?: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }
}

const eventBus = new EventBus();
    isValid: boolean;
    errors: string[];
}} => {{
    const errors: string[] = [];
    
    if (password.length < 8) {{
        errors.push('Password must be at least 8 characters long');
    }}
    
    if (!/[A-Z]/.test(password)) {{
        errors.push('Password must contain at least one uppercase letter');
    }}
    
    if (!/[a-z]/.test(password)) {{
        errors.push('Password must contain at least one lowercase letter');
    }}
    
    if (!/\d/.test(password)) {{
        errors.push('Password must contain at least one number');
    }}
    
    return {{
        isValid: errors.length === 0,

/**
 * @fileoverview Data Management Architecture
 * 
 * This module implements a comprehensive data management system with the following features:
 * - Automatic caching with configurable TTL
 * - Optimistic updates for better UX
 * - Background synchronization
 * - Conflict resolution strategies
 * - Offline support with queue management
 * 
 * Architecture Overview:
 * 1. Data Layer: Handles raw data operations and caching
 * 2. Business Logic Layer: Implements business rules and transformations
 * 3. Presentation Layer: Manages UI state and user interactions
 * 
 * @see {@link DataProvider} for the main provider component
 * @see {@link useData} for the primary hook
 * @see {@link DataContext} for the context interface
 */
        errors
    }};
}};