import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import FormButton from '../components/FormButton';
import Spinner from 'react-native-loading-spinner-overlay';
import { AuthContext } from '../navigation/AuthProvider';
import { getCountries, getStates, getCities } from '../services/locationApi';
import { colors } from '../styles/theme';

const ReceiverPickupRequestsScreen = () => {
  const {
    user,
    loading,
    searchReceiverPickups,
    saveReceiverLocationPreference,
    requestPickupContact,
    completePickup,
    handleRequestError,
  } =
    useContext(AuthContext);
  const preferredLocationRef = useRef({
    country: user.user?.PREFERRED_COUNTRY?.trim(),
    state: user.user?.PREFERRED_STATE?.trim(),
    city: user.user?.PREFERRED_CITY?.trim(),
  });
  const userToken = user.token;
  const [countryData, setCountryData] = useState([]);
  const [stateData, setStateData] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [country, setCountry] = useState(null);
  const [state, setState] = useState(null);
  const [city, setCity] = useState(null);
  const [countryName, setCountryName] = useState(null);
  const [stateName, setStateName] = useState(null);
  const [cityName, setCityName] = useState(null);
  const [pickupRequests, setPickupRequests] = useState(null);
  const [searching, setSearching] = useState(false);
  const [actionRequestNo, setActionRequestNo] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  useEffect(() => {
    let active = true;
    const loadLocations = async () => {
      try {
        const countries = await getCountries(userToken);
        if (!active) {
          return;
        }
        setCountryData(countries.map(item => ({
          value: item.iso2,
          label: item.name,
        })));

        const { country: preferredCountry, state: preferredState, city: preferredCity } =
          preferredLocationRef.current;
        if (!preferredCountry || !preferredState || !preferredCity) {
          return;
        }

        const selectedCountry = countries.find(
          item => item.name.toLowerCase() === preferredCountry.toLowerCase(),
        );
        if (!selectedCountry) {
          return;
        }
        setCountry(selectedCountry.iso2);
        setCountryName(selectedCountry.name);

        const states = await getStates(selectedCountry.iso2, userToken);
        if (!active) {
          return;
        }
        const mappedStates = states.map(item => ({ value: item.iso2, label: item.name }));
        setStateData(mappedStates);
        const selectedState = mappedStates.find(
          item => item.label.toLowerCase() === preferredState.toLowerCase(),
        );
        if (!selectedState) {
          return;
        }
        setState(selectedState.value);
        setStateName(selectedState.label);

        const cities = await getCities(selectedCountry.iso2, selectedState.value, userToken);
        if (!active) {
          return;
        }
        const mappedCities = cities.map(item => ({ value: item.id, label: item.name }));
        setCityData(mappedCities);
        const selectedCity = mappedCities.find(
          item => item.label.toLowerCase() === preferredCity.toLowerCase(),
        );
        if (selectedCity) {
          setCity(selectedCity.value);
          setCityName(selectedCity.label);
        }
      } catch (error) {
        if (active) {
          handleRequestError(error, 'Location lookup failed', 'Please try again.');
        }
      }
    };
    loadLocations();

    return () => {
      active = false;
    };
  }, [userToken, handleRequestError]);

  const loadStates = async countryCode => {
    setStateData([]);
    setCityData([]);
    try {
      const states = await getStates(countryCode, user.token);
      setStateData(states.map(item => ({ value: item.iso2, label: item.name })));
    } catch (error) {
      await handleRequestError(error, 'Location lookup failed', 'Please try again.');
    }
  };

  const loadCities = async (countryCode, stateCode) => {
    setCityData([]);
    try {
      const cities = await getCities(countryCode, stateCode, user.token);
      setCityData(cities.map(item => ({ value: item.id, label: item.name })));
    } catch (error) {
      await handleRequestError(error, 'Location lookup failed', 'Please try again.');
    }
  };

  const search = async () => {
    if (!countryName || !stateName || !cityName) {
      Alert.alert('Location required', 'Select a country, state, and city.');
      return;
    }

    setSearching(true);
    try {
      const results = await searchReceiverPickups({
        country: countryName,
        state: stateName,
        city: cityName,
      });
      setPickupRequests(results);
      await saveReceiverLocationPreference({
        country: countryName,
        state: stateName,
        city: cityName,
      });
    } catch (error) {
      await handleRequestError(
        error,
        'Search failed',
        'Unable to load pickup requests. Please try again.',
      );
    } finally {
      setSearching(false);
    }
  };

  const askForContact = async pickupRequestNo => {
    setActionRequestNo(pickupRequestNo);
    try {
      const status = await requestPickupContact(pickupRequestNo);
      if (status === 'PENDING') {
        setPickupRequests(requests =>
          requests.map(request =>
            request.PICKUP_REQUEST_NO === pickupRequestNo
              ? {...request, CONTACT_REQUEST_STATUS: 'PENDING'}
              : request,
          ),
        );
      }
    } finally {
      setActionRequestNo(null);
    }
  };

  const markCompleted = async pickupRequestNo => {
    setActionRequestNo(pickupRequestNo);
    try {
      if (await completePickup(pickupRequestNo)) {
        setPickupRequests(requests =>
          requests.map(request =>
            request.PICKUP_REQUEST_NO === pickupRequestNo
              ? {...request, PICKUP_STATUS: 'COMPLETED'}
              : request,
          ),
        );
      }
    } finally {
      setActionRequestNo(null);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Spinner visible={loading || searching || actionRequestNo !== null} />
      <Text style={styles.title}>Find pickup requests near you</Text>
      <Text style={styles.description}>
        Your last successful search is preselected. Change the location anytime; each successful search updates your default.
      </Text>

      <Dropdown
        style={[styles.dropdown, isFocus && styles.focusedDropdown]}
        data={countryData}
        labelField="label"
        valueField="value"
        placeholder="Select country"
        value={country}
        search
        searchPlaceholder="Search countries..."
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setCountry(item.value);
          setCountryName(item.label);
          setState(null);
          setStateName(null);
          setCity(null);
          setCityName(null);
          setPickupRequests(null);
          loadStates(item.value);
          setIsFocus(false);
        }}
      />
      <Dropdown
        style={[styles.dropdown, isFocus && styles.focusedDropdown]}
        data={stateData}
        labelField="label"
        valueField="value"
        placeholder="Select state"
        value={state}
        search
        searchPlaceholder="Search states..."
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setState(item.value);
          setStateName(item.label);
          setCity(null);
          setCityName(null);
          setPickupRequests(null);
          loadCities(country, item.value);
          setIsFocus(false);
        }}
      />
      <Dropdown
        style={[styles.dropdown, isFocus && styles.focusedDropdown]}
        data={cityData}
        labelField="label"
        valueField="value"
        placeholder="Select city"
        value={city}
        search
        searchPlaceholder="Search cities..."
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setCity(item.value);
          setCityName(item.label);
          setPickupRequests(null);
          setIsFocus(false);
        }}
      />

      <FormButton
        buttonTitle="Search"
        disabled={!countryName || !stateName || !cityName || searching}
        onPress={search}
      />

      {pickupRequests && (
        <View style={styles.results}>
          <Text style={styles.resultsTitle}>
            {pickupRequests.length
              ? `Matching requests (up to ${pickupRequests.length})`
              : 'No pickup requests found for this location.'}
          </Text>
          {pickupRequests.map(request => (
            <View
              key={request.PICKUP_REQUEST_NO}
              style={styles.requestCard}>
              <Text style={styles.requestTitle}>
                {`Request #${request.PICKUP_REQUEST_NO} - ${request.PICKUP_STATUS || 'OPEN'}`}
              </Text>
              <Text>
                Location: {request.DONOR_CITY}, {request.DONOR_STATE},{' '}
                {request.DONOR_COUNTRY}
              </Text>
              {request.DONOR_ADDRESS && (
                <Text>Address: {request.DONOR_ADDRESS}</Text>
              )}
              {request.DONOR_PIN_OR_ZIP && (
                <Text>Postal code: {request.DONOR_PIN_OR_ZIP}</Text>
              )}
              {request.DONOR_PHONE_NO && (
                <Text>Contact: {request.DONOR_PHONE_NO}</Text>
              )}
              <Text>
                Submitted: {String(request.ADD_TS || '').slice(0, 10)}
              </Text>
              <Text>
                Waste: bottles {request.PLASTIC_BOTTLE}, wrappers{' '}
                {request.PLASTIC_WRAPPER}, glass {request.GLASS_BOTTLE}, metal{' '}
                {request.METAL_CANS}, paper {request.PAPER_WASTE}, other{' '}
                {request.OTHER_WASTE}, electronics{' '}
                {request.ELECTRONIC_WASTE || '0'}, Batteries{' '}
                {request.BATTERY_WASTE || '0'}
              </Text>
              {request.PICKUP_STATUS === 'OPEN' &&
                !request.CONTACT_REQUEST_STATUS && (
                  <FormButton
                    buttonTitle="Request donor contact"
                    disabled={actionRequestNo !== null}
                    onPress={() => askForContact(request.PICKUP_REQUEST_NO)}
                  />
                )}
              {request.CONTACT_REQUEST_STATUS === 'PENDING' && (
                <Text style={styles.requestStatus}>
                  Contact request pending donor approval.
                </Text>
              )}
              {request.CONTACT_REQUEST_STATUS === 'DECLINED' && (
                <Text style={styles.requestStatus}>
                  The donor declined this contact request.
                </Text>
              )}
              {request.PICKUP_STATUS === 'CLAIMED' &&
                request.CONTACT_REQUEST_STATUS === 'ACCEPTED' && (
                  <FormButton
                    buttonTitle="Mark pickup complete"
                    disabled={actionRequestNo !== null}
                    onPress={() => markCompleted(request.PICKUP_REQUEST_NO)}
                  />
                )}
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

export default ReceiverPickupRequestsScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 18,
    backgroundColor: colors.page,
  },
  title: {
    marginBottom: 7,
    color: colors.greenDark,
    fontSize: 25,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
  description: {
    marginBottom: 17,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    fontFamily: 'Lato-Regular',
  },
  dropdown: {
    height: 48,
    marginBottom: 12,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: colors.greenBorder,
    borderRadius: 9,
    backgroundColor: colors.surface,
  },
  focusedDropdown: {
    borderColor: colors.green,
  },
  results: {
    marginTop: 24,
  },
  resultsTitle: {
    marginBottom: 12,
    color: colors.greenDark,
    fontSize: 17,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
  requestCard: {
    marginBottom: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 11,
    backgroundColor: colors.surface,
    gap: 6,
  },
  requestTitle: {
    fontWeight: '700',
    color: colors.greenDark,
    fontFamily: 'Lato-Regular',
  },
  requestStatus: {
    marginTop: 8,
    fontWeight: '600',
    color: colors.green,
    fontFamily: 'Lato-Regular',
  },
});
