import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleTabsProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleTabsProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleTabsProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleTabsProviderContext = createContext<{
    state: FlexibleTabsProviderState;
    dispatch: React.Dispatch<FlexibleTabsProviderAction>;
} | undefined>(undefined);

const FlexibleTabsProviderReducer = (state: FlexibleTabsProviderState, action: FlexibleTabsProviderAction): FlexibleTabsProviderState => {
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

/**
 * @api {post} /api/data Create new data entry
 * @apiName CreateData
 * @apiGroup Data
 * @apiVersion 1.0.0
 * 
 * @apiParam {String} name Required. The name of the data entry
 * @apiParam {String} [description] Optional. Description of the data entry
 * @apiParam {Object} [metadata] Optional. Additional metadata
 * 
 * @apiSuccess {String} id Unique identifier for the created entry
 * @apiSuccess {String} name The name of the entry
 * @apiSuccess {String} description The description of the entry
 * @apiSuccess {Date} createdAt Creation timestamp
 * @apiSuccess {Date} updatedAt Last update timestamp
 * 
 * @apiError {Object} 400 Bad Request - Invalid input data
 * @apiError {Object} 401 Unauthorized - Authentication required
 * @apiError {Object} 500 Internal Server Error - Server error
 * 
 * @apiExample {curl} Example usage:
 * curl -X POST http://api.example.com/data \
 *   -H "Content-Type: application/json" \
 *   -d '{"name": "Example", "description": "Test data"}'
 */
    }
};

export const FlexibleTabsProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleTabsProviderReducer, initialState);

    return (
        <FlexibleTabsProviderContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleTabsProviderContext.Provider>
    );
};

export const useFlexibleTabsProvider = () => {
    const context = useContext(FlexibleTabsProviderContext);
    if (!context) {
        throw new Error('useFlexibleTabsProvider must be used within a FlexibleTabsProviderProvider');
    }
    return context;
};