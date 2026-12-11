import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import FormInput from '../components/FormInput';
import FormButton from '../components/FormButton';

import Spinner from 'react-native-loading-spinner-overlay';
import { AuthContext } from '../navigation/AuthProvider';
import { colors } from '../styles/theme';

const LoginScreen = ({ navigation }) => {
  const { loading, login } = useContext(AuthContext);

  const loginSchema = Yup.object().shape({
    phone: Yup.string()
      .min(10, 'Enter 10 digits only')
      .max(10, 'Enter 10 digits only')
      .matches(
        /^[0-9]+$/,
        'Please enter only 10 digit phone number, country code is not required'
      )
      .required('Please enter your 10 digit phone number'),
    password: Yup.string()
      .min(4, 'Password is too short')
      .required('Please enter your password')
  });


  return (
    <Formik initialValues={{
      phone: '',
      password: '',
    }}
      validationSchema={loginSchema}
      onSubmit={values => login(values)}
    >
      {({ values
        , errors
        , touched
        , handleChange
        , setFieldTouched
        , isValid
        , handleSubmit
      }) => (
        <ScrollView contentContainerStyle={styles.container}>
          <Spinner visible={loading} />
          <View style={styles.card}>
            <Image
              source={require('../assets/Logo.png')}
              style={styles.logo}
            />
            <Text style={styles.eyebrow}>RECYCLE NOW</Text>
            <Text style={styles.text}>Sign in to RecycleNow</Text>
            <Text style={styles.text1}>
              Sign in to manage pickups and connect with your community.
            </Text>

          <FormInput
            onChangeText={handleChange('phone')}
            placeholderText="Phone Number (10 digits only)"
            maxLength={10}
            iconType="phone"
            keyboardType="phone-pad"
            autoCapitalize="none"
            autoCorrect={false}
            value={values.phone}
            onBlur={() => setFieldTouched('phone')}
          />
          {touched.phone && errors.phone && (
            <Text style={styles.errorText}>{errors.phone}</Text>
          )}

          <FormInput
            onChangeText={handleChange('password')}
            placeholderText="Password"
            iconType="lock"
            secureTextEntry={true}
            value={values.password}
            onBlur={() => setFieldTouched('password')}
          />
          {touched.password && errors.password && (
            <Text style={styles.errorText}>{errors.password}</Text>
          )}

          <FormButton
            onPress={handleSubmit}
            disabled={!isValid}
            buttonTitle="Login"
          />

          <View style={styles.loginPrompt}>
            <Text style={styles.promptText}>Don't have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.linkText}> Register</Text>
            </TouchableOpacity>
          </View>
          </View>
        </ScrollView>
      )}
    </Formik>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
    backgroundColor: colors.page,
  },
  card: {
    width: '100%',
    maxWidth: 460,
    alignItems: 'center',
    padding: 24,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  logo: {
    height: 76,
    width: 76,
    resizeMode: 'contain',
    marginBottom: 13,
  },
  eyebrow: {
    fontFamily: 'Lato-Regular',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#49876d',
  },
  text: {
    marginTop: 6,
    fontFamily: 'Lato-Regular',
    fontSize: 29,
    fontWeight: '700',
    color: colors.greenDark,
    letterSpacing: -0.5,
  },
  text1: {
    fontFamily: 'Lato-Regular',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 17,
    color: colors.muted,
  },
  promptText: {
    fontFamily: 'Lato-Regular',
    fontSize: 14,
    color: colors.muted,
  },
  linkText: {
    color: colors.green,
    fontWeight: '700',
    fontSize: 14,
  },
  loginPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  errorText: {
    fontSize: 12,
    color: '#b42318',
  },
});