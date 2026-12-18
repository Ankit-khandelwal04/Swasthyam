// API Configuration for SwasthTel App
// Automatically detects the correct IP from Expo's manifest

import { Platform } from 'react-native';
import Constants from 'expo-constants';

const getBaseUrl = (): string => {
  if (__DEV__) {
    // Get the debugger host from Expo - this contains the IP and port
    const debuggerHost = Constants.expoConfig?.hostUri || Constants.manifest?.debuggerHost;
    
    if (debuggerHost) {
      // Extract just the IP address (remove the port)
      const ip = debuggerHost.split(':')[0];
      console.log('API connecting to:', `http://${ip}:5000/api`);
      return `http://${ip}:5000/api`;
    }
    
    // Fallback for different platforms
    if (Platform.OS === 'android') {
      // Android emulator uses 10.0.2.2 to access host machine
      return 'http://10.0.2.2:5000/api';
    }
    
    // iOS simulator or web
    return 'http://localhost:5000/api';
  }
  
  // Production URL - update this when you deploy
  return 'https://your-production-api.com/api';
};

export const API_BASE_URL = getBaseUrl();

// OpenRouter AI Configuration (set EXPO_PUBLIC_OPENROUTER_API_KEY in local .env)
export const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
export const OPENROUTER_API_KEY = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY || '';

/**
 * Builds request headers for OpenRouter API calls and fails fast if the key is missing.
 */
export const getOpenRouterHeaders = (title: string): Record<string, string> => {
  if (!OPENROUTER_API_KEY) {
    throw new Error('OpenRouter API key is not configured. Set EXPO_PUBLIC_OPENROUTER_API_KEY in .env.');
  }
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
    'HTTP-Referer': 'https://swasthtel.app',
    'X-Title': title,
  };
};

export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    SIGNUP: '/auth/signup',
    LOGIN: '/auth/login',
    SOCIAL: '/auth/social',
    ME: '/auth/me',
    PROFILE: '/auth/profile',
    UPDATE_PROFILE: '/auth/profile',
    COMPLETE_ONBOARDING: '/auth/complete-onboarding',
    CHANGE_PASSWORD: '/auth/change-password',
    DELETE_ACCOUNT: '/auth/account',
    SEARCH_USERS: '/auth/search-users',
    FAMILY: '/auth/family',
  },
  // Oil consumption endpoints
  OIL: {
    LOG: '/oil/log',
    LOG_GROUP: '/oil/log-group',
    ENTRIES: '/oil/entries',
    TODAY: '/oil/today',
    WEEKLY_STATS: '/oil/stats/weekly',
    USER_STATUS: '/oil/user-oil-status',
    UPDATE: '/oil',
    DELETE: '/oil',
  },
  // Group endpoints
  GROUPS: {
    BASE: '/groups',
    INVITATIONS: '/groups/invitations',
    ADMIN: '/groups/admin',
    SEARCH_USERS: '/groups/search-users',
    INVITE: (id: string) => `/groups/${id}/invite`,
    ACCEPT: (id: string) => `/groups/${id}/accept`,
    REJECT: (id: string) => `/groups/${id}/reject`,
    LEAVE: (id: string) => `/groups/${id}/leave`,
    REMOVE_MEMBER: (id: string, userId: string) => `/groups/${id}/members/${userId}`,
    PROMOTE: (id: string, userId: string) => `/groups/${id}/promote/${userId}`,
    DETAIL: (id: string) => `/groups/${id}`,
    UPDATE: (id: string) => `/groups/${id}`,
    DELETE: (id: string) => `/groups/${id}`,
  },
  // Barcode scanning endpoints
  BARCODE: {
    SCAN: '/barcode/scan',
    SCAN_BASE64: '/barcode/scan-base64',
    LOOKUP: (barcode: string) => `/barcode/lookup/${barcode}`,
    SEARCH: '/barcode/search',
  },
};

export default {
  API_BASE_URL,
  API_ENDPOINTS,
};
