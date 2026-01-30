import { configureStore } from '@reduxjs/toolkit'
import userReducer from './slice/userSlice';
import feedReducer from './slice/feedSlice';
import connectionsReducer from './slice/connectionsSlice';
import requestReducer from './slice/requestSlice';

export const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReducer,
    connections: connectionsReducer,
    requests: requestReducer,
  },
})