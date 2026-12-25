import axios from 'axios';
import React, {createContext, useCallback, useEffect, useState} from 'react';
import {Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Keychain from 'react-native-keychain';
import {API_BASE_URL} from '../services/apiConfig';

const USER_STORAGE_KEY = 'user';
const AUTH_SERVICE = 'RecycleNow.Auth';

const getApiErrorMessage = (error, fallback) =>
  error.response && error.response.data && error.response.data.message
    ? error.response.data.message
    : fallback;

const getPublicSession = session => {
  const {token, ...userData} = session;
  if (userData.user && typeof userData.user === 'object') {
    userData.user = Object.fromEntries(
      Object.entries(userData.user).filter(
        ([key]) => key.toUpperCase() !== 'PASSWORD',
      ),
    );
  }
  return userData;
};

const saveSession = async session => {
  if (!session.token) {
    throw new Error('The server did not return an authentication token.');
  }
  const credentials = await Keychain.setGenericPassword(
    'RecycleNow',
    session.token,
    {service: AUTH_SERVICE},
  );
  if (!credentials) {
    throw new Error('Secure storage could not save the authentication token.');
  }
  await AsyncStorage.setItem(
    USER_STORAGE_KEY,
    JSON.stringify(getPublicSession(session)),
  );
};

const clearStoredSession = async () => {
  await Promise.all([
    Keychain.resetGenericPassword({service: AUTH_SERVICE}),
    AsyncStorage.removeItem(USER_STORAGE_KEY),
  ]);
};

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [usertype, setUserType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [splashLoading, setSplashLoading] = useState(true);

  const handleRequestError = useCallback(
    async (error, title, fallback) => {
      if (error.response && error.response.status === 401) {
        try {
          await clearStoredSession();
        } catch (storageError) {
          console.error('Unable to clear the expired session:', storageError);
        }
        setUser(null);
        setUserType(null);
        Alert.alert('Session expired', 'Please sign in again.');
        return;
      }

      Alert.alert(title, getApiErrorMessage(error, fallback));
    },
    [],
  );

  const register = async input => {
    setLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/register`, {
        fullname: input.fullname,
        phone: input.phone,
        password: input.password,
        confirmpassword: input.confirmpassword,
        usertype: input.usertype,
      });
      return true;
    } catch (error) {
      await handleRequestError(
        error,
        'Registration failed',
        'Please check your details and try again.',
      );
      return false;
    } finally {
      setLoading(false);
    }
  };

  const login = async input => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/login`, {
        phone: input.phone,
        password: input.password,
        clientType: 'mobile',
      });
      const signedInUser = response.data;
      await saveSession(signedInUser);
      setUserType(signedInUser.usertype);
      setUser(signedInUser);
    } catch (error) {
      await handleRequestError(
        error,
        'Login failed',
        'Please check your phone number and password. If this keeps happening, check secure storage on this device.',
      );
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await clearStoredSession();
      setUser(null);
      setUserType(null);
    } catch (error) {
      console.error('Unable to clear the session:', error);
      Alert.alert('Logout failed', 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isLoggedIn = useCallback(async () => {
    try {
      const storedUser = await AsyncStorage.getItem(USER_STORAGE_KEY);
      if (!storedUser) {
        await clearStoredSession();
        return;
      }

      const persistedUser = JSON.parse(storedUser);
      if (!persistedUser || typeof persistedUser !== 'object') {
        throw new Error('Stored session data is invalid.');
      }

      let credentials = await Keychain.getGenericPassword({
        service: AUTH_SERVICE,
      });
      let token = credentials ? credentials.password : persistedUser.token;

      if (!token) {
        await clearStoredSession();
        return;
      }
      if (!credentials) {
        await saveSession({...persistedUser, token});
      }

      const publicSession = getPublicSession({...persistedUser, token});
      setUser({...publicSession, token});
      setUserType(publicSession.usertype);
    } catch (error) {
      console.error('Unable to restore the saved session:', error);
      try {
        await clearStoredSession();
      } catch (storageError) {
        console.error('Unable to remove the invalid session:', storageError);
      }
      setUser(null);
      setUserType(null);
      Alert.alert('Session unavailable', 'Please sign in again.');
    } finally {
      setSplashLoading(false);
    }
  }, []);

  const submitPickup = async (endpoint, payload, title, fallback) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/${endpoint}`,
        payload,
        {headers: {Authorization: `Bearer ${user.token}`}},
      );
      const updatedUser = {...user, pickupdata: response.data.pickupdata};
      await saveSession(updatedUser);
      setUser(updatedUser);
      return true;
    } catch (error) {
      await handleRequestError(error, title, fallback);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const newpickup = (
    plasticbottles,
    plasticwrapper,
    glassbottles,
    metalcans,
    paperbox,
    otherthermocolplasticwaste,
    electronicwaste,
    batterywaste,
    country,
    state,
    city,
    address,
    ziporpin,
    phone,
  ) =>
    submitPickup(
      'newpickup',
      {
        plasticbottles,
        plasticwrapper,
        glassbottles,
        metalcans,
        paperbox,
        otherthermocolplasticwaste,
        electronicwaste,
        batterywaste,
        country,
        state,
        city,
        address,
        ziporpin,
        phone,
      },
      'Pickup request failed',
      'Please try again.',
    );

  const updatepickup = (
    plasticbottles,
    plasticwrapper,
    glassbottles,
    metalcans,
    paperbox,
    otherthermocolplasticwaste,
    electronicwaste,
    batterywaste,
    country,
    state,
    city,
    address,
    ziporpin,
    phone,
    pickuprequestno,
  ) =>
    submitPickup(
      'updatepickup',
      {
        plasticbottles,
        plasticwrapper,
        glassbottles,
        metalcans,
        paperbox,
        otherthermocolplasticwaste,
        electronicwaste,
        batterywaste,
        country,
        state,
        city,
        address,
        ziporpin,
        phone,
        pickuprequestno,
      },
      'Pickup update failed',
      'Please try again.',
    );

  const searchReceiverPickups = async location => {
    const response = await axios.get(`${API_BASE_URL}/receiver/pickups`, {
      params: location,
      headers: {Authorization: `Bearer ${user.token}`},
    });
    return response.data.pickupdata;
  };

  const requestWithAuth = useCallback(
    async (method, path, data, title, fallback) => {
      try {
        const response = await axios({
          method,
          url: `${API_BASE_URL}${path}`,
          data,
          headers: {Authorization: `Bearer ${user.token}`},
        });
        return response.data;
      } catch (error) {
        await handleRequestError(error, title, fallback);
        return null;
      }
    },
    [user, handleRequestError],
  );

  const saveReceiverLocationPreference = useCallback(
    async location => {
      const response = await requestWithAuth(
        'put',
        '/receiver/location-preference',
        location,
        'Location preference update failed',
        'Your search worked, but we could not save this location for next time.',
      );
      if (!response) {
        return false;
      }

      const updatedUser = {
        ...user,
        user: {
          ...user.user,
          PREFERRED_COUNTRY: response.location.country,
          PREFERRED_STATE: response.location.state,
          PREFERRED_CITY: response.location.city,
        },
      };
      try {
        await saveSession(updatedUser);
        setUser(updatedUser);
        return true;
      } catch (error) {
        await handleRequestError(
          error,
          'Location preference update failed',
          'Your search worked, but we could not save this location for next time.',
        );
        return false;
      }
    },
    [handleRequestError, requestWithAuth, user],
  );

  const refreshPickupRequests = useCallback(async () => {
    const response = await requestWithAuth(
      'get',
      '/donor/pickups',
      undefined,
      'Pickup history failed',
      'Unable to refresh your pickup history.',
    );
    if (!response) {
      return null;
    }

    const updatedUser = {...user, pickupdata: response.pickupdata};
    try {
      await saveSession(updatedUser);
      setUser(updatedUser);
      return response.pickupdata;
    } catch (error) {
      await handleRequestError(
        error,
        'Pickup history failed',
        'Unable to save your refreshed pickup history.',
      );
      return null;
    }
  }, [handleRequestError, requestWithAuth, user]);

  const requestPickupContact = useCallback(async pickupRequestNo => {
    const response = await requestWithAuth(
      'post',
      `/receiver/pickups/${pickupRequestNo}/contact-requests`,
      undefined,
      'Contact request failed',
      'Unable to send your request. Please try again.',
    );
    return response ? response.status : null;
  }, [requestWithAuth]);

  const getPickupContactRequests = useCallback(async pickupRequestNo => {
    const response = await requestWithAuth(
      'get',
      `/donor/pickups/${pickupRequestNo}/contact-requests`,
      undefined,
      'Contact requests failed',
      'Unable to load contact requests.',
    );
    return response ? response.requests : null;
  }, [requestWithAuth]);

  const decidePickupContactRequest = useCallback(async (
    pickupRequestNo,
    receiverAccount,
    decision,
  ) => {
    const response = await requestWithAuth(
      'post',
      `/donor/pickups/${pickupRequestNo}/contact-requests/${receiverAccount}`,
      {decision},
      'Contact request update failed',
      'Unable to update this contact request.',
    );
    return response ? response.status : null;
  }, [requestWithAuth]);

  const cancelPickup = useCallback(async pickupRequestNo => {
    const response = await requestWithAuth(
      'post',
      `/donor/pickups/${pickupRequestNo}/cancel`,
      undefined,
      'Pickup cancellation failed',
      'Unable to cancel this pickup.',
    );
    return response ? response.status === 'CANCELLED' : false;
  }, [requestWithAuth]);

  const completePickup = useCallback(async pickupRequestNo => {
    const response = await requestWithAuth(
      'post',
      `/receiver/pickups/${pickupRequestNo}/complete`,
      undefined,
      'Pickup completion failed',
      'Unable to complete this pickup.',
    );
    return response ? response.status === 'COMPLETED' : false;
  }, [requestWithAuth]);

  useEffect(() => {
    isLoggedIn();
  }, [isLoggedIn]);

  return (
    <AuthContext.Provider
      value={{
        login,
        register,
        logout,
        loading,
        user,
        usertype,
        splashLoading,
        newpickup,
        updatepickup,
        searchReceiverPickups,
        saveReceiverLocationPreference,
        refreshPickupRequests,
        requestPickupContact,
        getPickupContactRequests,
        decidePickupContactRequest,
        cancelPickup,
        completePickup,
        handleRequestError,
      }}>
      {children}
    </AuthContext.Provider>
  );
};
