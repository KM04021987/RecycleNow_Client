import React, { useContext, useState, useEffect } from 'react';
import {
  Alert,
  View,
  Text,
  TextInput,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import FormButton from '../components/FormButton';
import Spinner from 'react-native-loading-spinner-overlay';
import { AuthContext } from '../navigation/AuthProvider';
import { Dropdown } from 'react-native-element-dropdown';
import { useRoute } from '@react-navigation/native';
import { getCountries, getStates, getCities } from '../services/locationApi';
import { colors } from '../styles/theme';

const plastic_bottles_data = [
  { label: 'None', value: '0' },
  { label: 'Above 5 Bottles', value: 'Above 5 Bottles' },
  { label: 'Above 10 Bottles', value: 'Above 10 Bottles' },
  { label: 'Above 20 Bottles', value: 'Above 20 Bottles' },
  { label: 'Above 30 Bottles', value: 'Above 30 Bottles' },
  { label: 'Above 50 Bottles', value: 'Above 50 Bottles' },
];

const plastic_wrapper_data = [
  { label: 'None', value: '0' },
  { label: 'Above 10 Plastic Wrapper/Bag', value: 'Above 10 Plastic Wrapper/Bag' },
  { label: 'Above 25 Plastic Wrapper/Bag', value: 'Above 25 Plastic Wrapper/Bag' },
  { label: 'Above 50 Plastic Wrapper/Bag', value: 'Above 50 Plastic Wrapper/Bag' },
  { label: 'Above 100 Plastic Wrapper/Bag', value: 'Above 100 Plastic Wrapper/Bag' },
];

const glass_bottles_data = [
  { label: 'None', value: '0' },
  { label: 'Above 5 Bottles', value: 'Above 5 Bottles' },
  { label: 'Above 10 Bottles', value: 'Above 10 Bottles' },
  { label: 'Above 20 Bottles', value: 'Above 20 Bottles' },
  { label: 'Above 30 Bottles', value: 'Above 30 Bottles' },
  { label: 'Above 50 Bottles', value: 'Above 50 Bottles' },
];

const metal_cans_data = [
  { label: 'None', value: '0' },
  { label: 'Above 5 cans', value: 'Above 5 cans' },
  { label: 'Above 10 cans', value: 'Above 10 cans' },
  { label: 'Above 20 cans', value: 'Above 20 cans' },
  { label: 'Above 30 cans', value: 'Above 30 cans' },
];

const paper_box_data = [
  { label: 'None', value: '0' },
  { label: 'Above 2 Kilogram', value: 'Above 2 Kilogram' },
  { label: 'Above 5 Kilogram', value: 'Above 5 Kilogram' },
  { label: 'Above 10 Kilogram', value: 'Above 10 Kilogram' },
  { label: 'Above 15 Kilogram', value: 'Above 15 Kilogram' },
];

const other_thermocol_plastic_waste_data = [
  { label: 'None', value: '0' },
  { label: 'Less', value: 'Less' },
  { label: 'Medium', value: 'Medium' },
  { label: 'More', value: 'More' },
];

const electronic_waste_data = [
  { label: 'None', value: '0' },
  { label: '1-3 items', value: '1-3 items' },
  { label: '4-10 items', value: '4-10 items' },
  { label: 'Above 10 items', value: 'Above 10 items' },
];

const battery_waste_data = [
  { label: 'None', value: '0' },
  { label: '1-5 batteries', value: '1-5 batteries' },
  { label: '6-20 batteries', value: '6-20 batteries' },
  { label: 'Above 20 batteries', value: 'Above 20 batteries' },
];


const EditPickupDetailsScreen = ({ navigation }) => {
  const route = useRoute();
  const pickuprequestno = route.params.pickuprecord.PICKUP_REQUEST_NO
  const pickuparray = route.params.pickuprecord

  const [updated, setUpdated] = useState(false);
  const { user, updatepickup, loading, handleRequestError } = useContext(AuthContext);

  const [plasticbottles, setPlasticbottles] = useState(route.params.pickuprecord.PLASTIC_BOTTLE);
  const [plasticwrapper, setPlasticwrapper] = useState(route.params.pickuprecord.PLASTIC_WRAPPER);
  const [glassbottles, setGlassbottles] = useState(route.params.pickuprecord.GLASS_BOTTLE);
  const [metalcans, setMetalcans] = useState(route.params.pickuprecord.METAL_CANS);
  const [paperbox, setPaperbox] = useState(route.params.pickuprecord.PAPER_WASTE);
  const [otherthermocolplasticwaste, setOtherthermocolplasticwaste] = useState(route.params.pickuprecord.OTHER_WASTE);
  const [electronicwaste, setElectronicwaste] = useState(route.params.pickuprecord.ELECTRONIC_WASTE || '0');
  const [batterywaste, setBatterywaste] = useState(route.params.pickuprecord.BATTERY_WASTE || '0');

  const [address, setAddress] = useState(route.params.pickuprecord.DONOR_ADDRESS);
  const [ziporpin, setZiporpin] = useState(route.params.pickuprecord.DONOR_PIN_OR_ZIP);
  const [phone, setPhone] = useState(route.params.pickuprecord.DONOR_PHONE_NO);

  const [countryData, setCountryData] = useState([]);
  const [stateData, setStateData] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [country, setCountry] = useState(null);
  const [state, setState] = useState(null);
  const [city, setCity] = useState(null);
  const [countryName, setCountryName] = useState(route.params.pickuprecord.DONOR_COUNTRY);
  const [stateName, setStateName] = useState(route.params.pickuprecord.DONOR_STATE);
  const [cityName, setCityName] = useState(route.params.pickuprecord.DONOR_CITY);

  const [isFocus, setIsFocus] = useState(false);

  useEffect(() => {
    let active = true;
    const loadLocations = async () => {
      try {
        const countries = await getCountries(user.token);
        if (!active) {
          return;
        }
        const mappedCountries = countries.map(countryOption => ({
          value: countryOption.iso2,
          label: countryOption.name,
        }));
        setCountryData(mappedCountries);
        const savedCountry = mappedCountries.find(
          item => item.label.toLowerCase() === pickuparray.DONOR_COUNTRY.trim().toLowerCase(),
        );
        if (!savedCountry) {
          return;
        }
        setCountry(savedCountry.value);

        const states = await getStates(savedCountry.value, user.token);
        if (!active) {
          return;
        }
        const mappedStates = states.map(item => ({ value: item.iso2, label: item.name }));
        setStateData(mappedStates);
        const savedState = mappedStates.find(
          item => item.label.toLowerCase() === pickuparray.DONOR_STATE.trim().toLowerCase(),
        );
        if (!savedState) {
          return;
        }
        setState(savedState.value);

        const cities = await getCities(savedCountry.value, savedState.value, user.token);
        if (!active) {
          return;
        }
        const mappedCities = cities.map(item => ({ value: item.id, label: item.name }));
        setCityData(mappedCities);
        const savedCity = mappedCities.find(
          item => item.label.toLowerCase() === pickuparray.DONOR_CITY.trim().toLowerCase(),
        );
        if (savedCity) {
          setCity(savedCity.value);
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
  }, [user.token, handleRequestError, pickuparray]);

  const handleState = async countryCode => {
    setStateData([]);
    setCityData([]);
    try {
      const states = await getStates(countryCode, user.token);
      setStateData(states.map(item => ({ value: item.iso2, label: item.name })));
    } catch (error) {
      await handleRequestError(error, 'Location lookup failed', 'Please try again.');
    }
  };

  const handleCity = async (countryCode, stateCode) => {
    setCityData([]);
    try {
      const cities = await getCities(countryCode, stateCode, user.token);
      setCityData(cities.map(item => ({ value: item.id, label: item.name })));
    } catch (error) {
      await handleRequestError(error, 'Location lookup failed', 'Please try again.');
    }
  };

  const submitUpdate = async () => {
    if (
      !countryName ||
      !stateName ||
      !cityName ||
      !address ||
      !address.trim() ||
      !ziporpin ||
      !ziporpin.trim() ||
      !/^\d{10}$/.test(phone || '')
    ) {
      Alert.alert(
        'Pickup details required',
        'Select a country, state, and city, then enter an address, postal code, and 10-digit phone number.',
      );
      return;
    }

    if (await updatepickup(
      plasticbottles,
      plasticwrapper,
      glassbottles,
      metalcans,
      paperbox,
      otherthermocolplasticwaste,
      electronicwaste,
      batterywaste,
      countryName,
      stateName,
      cityName,
      address.trim(),
      ziporpin.trim(),
      phone,
      pickuprequestno,
    )) {
      setUpdated(true);
    }
  };

  if (!updated) {
    return (
      <ScrollView>
        <Spinner visible={loading} />
        <View style={styles.backBar}>
          <TouchableOpacity
            onPress={() => navigation.navigate('PickupDetails', { pickuparray })}
          >
            <Text style={styles.backText}>
              {'<'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.container}>
          <StatusBar barStyle="dark-content" />
          <View style={styles.formCard}>

            <Text style={styles.sectionTitle}>
              Update your pickup details
            </Text>

            <Text style={styles.fieldLabel}>
              Plastic bottles
            </Text>

            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              iconStyle={styles.iconStyle}
              data={plastic_bottles_data}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.PLASTIC_BOTTLE : '...'}
              value={plasticbottles}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setPlasticbottles(item.value);
                setIsFocus(false);
              }}
            />



            <Text style={styles.fieldLabel}>
              Plastic wrappers / single-use bags
            </Text>

            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              iconStyle={styles.iconStyle}
              data={plastic_wrapper_data}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.PLASTIC_WRAPPER : '...'}
              value={plasticwrapper}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setPlasticwrapper(item.value);
                setIsFocus(false);
              }}
            />


            <Text style={styles.fieldLabel}>
              Glass bottles / glass waste
            </Text>

            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              iconStyle={styles.iconStyle}
              data={glass_bottles_data}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.GLASS_BOTTLE : '...'}
              value={glassbottles}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setGlassbottles(item.value);
                setIsFocus(false);
              }}
            />

            <Text style={styles.fieldLabel}>
              Metal cans / metal waste
            </Text>

            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              iconStyle={styles.iconStyle}
              data={metal_cans_data}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.METAL_CANS : '...'}
              value={metalcans}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setMetalcans(item.value);
                setIsFocus(false);
              }}
            />

            <Text style={styles.fieldLabel}>
              Paper / paper boxes
            </Text>

            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              iconStyle={styles.iconStyle}
              data={paper_box_data}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.PAPER_WASTE : '...'}
              value={paperbox}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setPaperbox(item.value);
                setIsFocus(false);
              }}
            />

            <Text style={styles.fieldLabel}>
              Electronics waste (Desktop, Laptop, Mobile phone, etc.)
            </Text>

            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              iconStyle={styles.iconStyle}
              data={electronic_waste_data}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.ELECTRONIC_WASTE || 'None' : '...'}
              value={electronicwaste}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setElectronicwaste(item.value);
                setIsFocus(false);
              }}
            />

            <Text style={styles.fieldLabel}>
              Batteries
            </Text>

            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              iconStyle={styles.iconStyle}
              data={battery_waste_data}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.BATTERY_WASTE || 'None' : '...'}
              value={batterywaste}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setBatterywaste(item.value);
                setIsFocus(false);
              }}
            />

            <Text style={styles.fieldLabel}>
              Other dry waste (thermocol / plastic)
            </Text>

            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              iconStyle={styles.iconStyle}
              data={other_thermocol_plastic_waste_data}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.OTHER_WASTE : '...'}
              value={otherthermocolplasticwaste}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setOtherthermocolplasticwaste(item.value);
                setIsFocus(false);
              }}
            />

            <Text style={styles.sectionTitle}>
              Pickup location
            </Text>

            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={countryData}
              search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.DONOR_COUNTRY : '...'}
              searchPlaceholder="Search..."
              value={country}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setCountry(item.value);
                setCountryName(item.label);
                setState(null);
                setStateName(null);
                setCity(null);
                setCityName(null);
                setCityData([]);
                handleState(item.value);
                setIsFocus(false);
              }}
            />
            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={stateData}
              search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.DONOR_STATE : '...'}
              searchPlaceholder="Search..."
              value={state}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setState(item.value);
                setStateName(item.label);
                setCity(null);
                setCityName(null);
                handleCity(country, item.value);
                setIsFocus(false);
              }}
            />
            <Dropdown
              style={[styles.dropdown, isFocus && styles.focusedDropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={cityData}
              search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? route.params.pickuprecord.DONOR_CITY : '...'}
              searchPlaceholder="Search..."
              value={city}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setCity(item.value);
                setCityName(item.label);
                setIsFocus(false);
              }}
            />
            <TextInput
              style={styles.input}
              value={address}
              placeholder={route.params.pickuprecord.DONOR_ADDRESS}
              maxLength={100}
              onChangeText={text => setAddress(text)}
            />

            <TextInput
              style={styles.input}
              value={ziporpin}
              placeholder={route.params.pickuprecord.DONOR_PIN_OR_ZIP}
              keyboardType="default"
              maxLength={10}
              onChangeText={text => setZiporpin(text)}
            />

            <Text style={styles.sectionTitle}>
              Contact information
            </Text>

            <TextInput
              style={styles.input}
              value={phone}
              placeholder={route.params.pickuprecord.DONOR_PHONE_NO}
              keyboardType="phone-pad"
              maxLength={10}
              onChangeText={text => setPhone(text)}
            />

            <FormButton
              buttonTitle="Update"
              onPress={submitUpdate}
            />

          </View>
        </View>
      </ScrollView>
    )
  }
  else {
    return (
      <ScrollView contentContainerStyle={styles.container2}>
        <Spinner visible={loading} />
        <Text style={styles.text}>Pickup request updated. Return to your pickup history to view the changes.</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Dashboard')}>
          <Text style={styles.text2}>Go Back</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  };
}

export default EditPickupDetailsScreen;

const styles = StyleSheet.create({
  text: {
    fontFamily: 'Lato-Regular',
    fontSize: 17,
    color: colors.greenDark,
    textAlign: 'center',
  },
  text2: {
    fontFamily: 'Lato-Regular',
    fontSize: 15,
    fontWeight: '700',
    color: colors.green,
  },
  input: {
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.greenBorder,
    backgroundColor: colors.surface,
    color: colors.text,
    fontFamily: 'Lato-Regular',
    fontSize: 15,
    borderRadius: 9,
    paddingHorizontal: 14,
    height: 48,
  },
  container: {
    flexGrow: 1,
    backgroundColor: colors.page,
    padding: 16,
  },
  container2: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.page,
  },
  backBar: {
    height: 48,
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: colors.page,
  },
  backText: {
    color: colors.green,
    fontSize: 28,
    lineHeight: 32,
  },
  formCard: {
    padding: 19,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.surface,
  },
  sectionTitle: {
    marginTop: 12,
    marginBottom: 10,
    color: colors.greenDark,
    fontFamily: 'Lato-Regular',
    fontSize: 16,
    fontWeight: '700',
  },
  fieldLabel: {
    marginVertical: 6,
    color: '#3a4d42',
    fontFamily: 'Lato-Regular',
    fontSize: 13,
    fontWeight: '600',
  },
  dropdown: {
    height: 48,
    borderColor: colors.greenBorder,
    borderWidth: 1,
    borderRadius: 9,
    paddingHorizontal: 11,
    marginBottom: 12,
    backgroundColor: colors.surface,
  },
  focusedDropdown: {
    borderColor: colors.green,
  },
  placeholderStyle: {
    fontSize: 14,
    color: colors.muted,
    fontFamily: 'Lato-Regular',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: colors.text,
    fontFamily: 'Lato-Regular',
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 14,
    fontFamily: 'Lato-Regular',
  },
});