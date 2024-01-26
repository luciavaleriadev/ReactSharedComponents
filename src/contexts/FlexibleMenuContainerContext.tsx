import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartAccordionWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartAccordionWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartAccordionWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartAccordionWrapperContext = createContext<{
    state: SmartAccordionWrapperState;
    dispatch: React.Dispatch<SmartAccordionWrapperAction>;
} | undefined>(undefined);

const SmartAccordionWrapperReducer = (state: SmartAccordionWrapperState, action: SmartAccordionWrapperAction): SmartAccordionWrapperState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };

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
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const SmartAccordionWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartAccordionWrapperReducer, initialState);

    return (
        <SmartAccordionWrapperContext.Provider value={ state, dispatch }>
            {children}
        </SmartAccordionWrapperContext.Provider>
    );
};

export const useSmartAccordionWrapper = () => {
    const context = useContext(SmartAccordionWrapperContext);
    if (!context) {
        throw new Error('useSmartAccordionWrapper must be used within a SmartAccordionWrapperProvider');
    }
    return context;
};