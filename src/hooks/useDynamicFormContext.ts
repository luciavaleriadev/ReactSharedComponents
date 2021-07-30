import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartCardHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartCardHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartCardHookState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartCardHookContext = createContext<{
    state: SmartCardHookState;
    dispatch: React.Dispatch<SmartCardHookAction>;
} | undefined>(undefined);

const SmartCardHookReducer = (state: SmartCardHookState, action: SmartCardHookAction): SmartCardHookState => {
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

export const SmartCardHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartCardHookReducer, initialState);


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
    return (
        <SmartCardHookContext.Provider value={ state, dispatch }>
            {children}
        </SmartCardHookContext.Provider>
    );
};

export const useSmartCardHook = () => {
    const context = useContext(SmartCardHookContext);
    if (!context) {
        throw new Error('useSmartCardHook must be used within a SmartCardHookProvider');
    }
    return context;
};