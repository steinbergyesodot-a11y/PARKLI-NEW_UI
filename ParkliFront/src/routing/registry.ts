import { type ComponentType, lazy } from 'react';


export type UserRole = 'admin' | 'user' | 'guest';


export interface RouteEntry {
  path: string;
  component: ComponentType<any>;
  title: string;
  isProtected?: boolean;
  roles?: UserRole[];
}


export const ROUTE_REGISTRY = {
  HOME: {
    path: '/',
    component: lazy(() => import('../pages/HomePage')),
    title: 'Home',
  },
  SIGNUP: {
     path: '/signup',
    component: lazy(() => import('../pages/SignupPage')),
    title: 'Signup', 
  },
  LOGIN: {
    path: '/login',
    component: lazy(() => import('../pages/LoginPage.tsx')),
    title: 'Login',
  },
  PROFILE:{
    path: '/profile',
    component: lazy(() => import('../pages/ProfilePage')),
    title: 'Profile',
  },
  EDIT_PROFILE: {
    path: '/profile/edit',
    component: lazy(() => import('../pages/EditProfilePage')),
    title: 'Edit profile',
  },
  FIND_PARKING: {
    path: '/find-parking',
    component: lazy(() => import('../pages/FindParkingPage.tsx')),
    title: 'Dashboard',
    isProtected: true,
    roles: ['admin', 'user'],
  },
  PAYMENT: {
    path: '/payment/:drivewayId',
    component: lazy(() => import('../pages/PaymentPage.tsx')),
    title: 'Payment',
    isProtected: true,
    roles: ['admin', 'user'],
  },
  PAYMENT_SUCCESS: {
    path: '/payment-success',
    component: lazy(() => import('../pages/PaymentSuccess.tsx')),
    title: 'Payment Success',
    isProtected: true,
    roles: ['admin', 'user'],
  },
  ABOUT: {
    path: '/about',
    component: lazy(() => import('../pages/AboutPage')),
    title: 'About',
  },
  ONBOARD_COMPLETE: {
    path: '/onboarding-complete',
    component: lazy(() => import('../pages/OnboardComplete')),
    title: 'Onboard Complete',
    isProtected: true,
    roles: ['admin', 'user'],
  },
  ONBOARD_RETRY: {
    path: '/Onboard-Retry',
    component: lazy(() => import('../pages/Onboard-RetryPage')),
    title: 'Onboard Retry',
    isProtected: true,
    roles: ['admin', 'user'],
  },
 HELP:{
    path: '/help',
    component: lazy(() => import('../pages/HelpPage')),
    title: 'Help',
  },
  BECOME_HOST: {
    path: '/become-host',
    component: lazy(() => import('../pages/BecomeHostPage.tsx')),
    title: 'Become Host',
    isProtected: true,
    roles: ['admin', 'user'],
  },
  MY_BOOKINGS: {
    path: '/my-bookings',
    component: lazy(() => import('../pages/MyBookingsPage')),
    title: 'My Bookings',
    isProtected: true,
    roles: ['admin', 'user'],
  },
  MY_LISTINGS: {
    path: '/my-listings',
    component: lazy(() => import('../pages/MyListingsPage.tsx')),
    title: 'My Listings',
    isProtected: true,
    roles: ['admin', 'user'],
  }
} as const;