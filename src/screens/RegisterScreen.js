import React, { useContext } from 'react';
import {
  Alert,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import FormInput from '../components/FormInput';
import FormButton from '../components/FormButton';
import Spinner from 'react-native-loading-spinner-overlay';
import { AuthContext } from '../navigation/AuthProvider';
import { colors } from '../styles/theme';

const RegisterScreen = ({ navigation }) => {
  const { register, loading } = useContext(AuthContext);

  const registrationSchema = Yup.object().shape({
    fullname: Yup.string()
      .min(2, 'Too Short!')
      .max(30, 'Too Long!')
      .required('Please enter your full name'),
    phone: Yup.string()
      .length(10, 'Enter 10 digits only')
      .matches(
        /^[0-9]+$/,
        'Please enter only 10 digit phone number, country code is not required',
      )
      .required('Please enter your 10 digit phone number'),
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .max(72, 'Password must be no more than 72 characters')
      .required('Please enter your password'),
    confirmpassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Your passwords do not match')
      .required('Confirm password is required'),
    usertype: Yup.string()
      .matches(
        /^[DR]$/i,
        'Must be either "D" or "R". Please type "D" if you are a donor, type "R" if you are a receiver',
      )
      .required(
        'If you are a Donor please type "D", if you are a Receiver then type "R"',
      ),
  });

  const handleSubmit = async values => {
    if (await register(values)) {
      Alert.alert(
        'Congratulations!',
        'You have successfully created your account.',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }],
      );
    }
  };

  return (
    <Formik
      initialValues={{
        fullname: '',
        phone: '',
        password: '',
        confirmpassword: '',
        usertype: 'D',
      }}
      validationSchema={registrationSchema}
      onSubmit={handleSubmit}>
      {({
        values,
        errors,
        touched,
        handleChange,
        setFieldValue,
        setFieldTouched,
        isValid,
        handleSubmit: submitForm,
      }) => (
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <Spinner visible={loading} />
          <View style={styles.card}>
          <Text style={styles.eyebrow}>RECYCLE NOW</Text>
          <Text style={styles.text}>Create your account</Text>
          <Text style={styles.description}>
            Join your local recycling community as a donor or receiver.
          </Text>

          <FormInput
            placeholderText="Full Name"
            maxLength={30}
            iconType="user"
            autoCapitalize="words"
            autoCorrect={false}
            value={values.fullname}
            onChangeText={handleChange('fullname')}
            onBlur={() => setFieldTouched('fullname')}
          />
          {touched.fullname && errors.fullname && (
            <Text style={styles.errorText}>{errors.fullname}</Text>
          )}

          <FormInput
            placeholderText="Phone Number (10 digits only)"
            maxLength={10}
            iconType="phone"
            keyboardType="phone-pad"
            autoCapitalize="none"
            autoCorrect={false}
            value={values.phone}
            onChangeText={handleChange('phone')}
            onBlur={() => setFieldTouched('phone')}
          />
          {touched.phone && errors.phone && (
            <Text style={styles.errorText}>{errors.phone}</Text>
          )}

          <FormInput
            placeholderText="Password"
            iconType="lock"
            secureTextEntry
            value={values.password}
            onChangeText={handleChange('password')}
            onBlur={() => setFieldTouched('password')}
          />
          {touched.password && errors.password && (
            <Text style={styles.errorText}>{errors.password}</Text>
          )}

          <FormInput
            placeholderText="Confirm Password"
            iconType="lock"
            secureTextEntry
            value={values.confirmpassword}
            onChangeText={handleChange('confirmpassword')}
            onBlur={() => setFieldTouched('confirmpassword')}
          />
          {touched.confirmpassword && errors.confirmpassword && (
            <Text style={styles.errorText}>{errors.confirmpassword}</Text>
          )}

          <Text style={styles.roleLabel}>Account type</Text>
          <View style={styles.roleRow}>
            {[
              { value: 'D', title: 'Donor', description: 'I have dry waste' },
              { value: 'R', title: 'Receiver', description: 'I collect recyclables' },
            ].map(role => (
              <TouchableOpacity
                key={role.value}
                accessibilityRole="radio"
                accessibilityState={{ selected: values.usertype === role.value }}
                style={[
                  styles.roleOption,
                  values.usertype === role.value && styles.roleOptionSelected,
                ]}
                onPress={() => setFieldValue('usertype', role.value)}>
                <Text style={styles.roleTitle}>{role.title}</Text>
                <Text style={styles.roleDescription}>{role.description}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <FormButton
            onPress={submitForm}
            disabled={!isValid}
            buttonTitle="Register"
          />

          <View style={styles.textPrivate}>
            <Text style={styles.color_textPrivate}>
              By registering, you confirm that you accept our{' '}
            </Text>
            <TouchableOpacity onPress={() => Alert.alert('Terms of service')}>
              <Text style={[styles.color_textPrivate, styles.policyLink]}>
                Terms of service
              </Text>
            </TouchableOpacity>
            <Text style={styles.color_textPrivate}> and </Text>
            <Text style={styles.color_textPrivate}>Privacy Policy</Text>
          </View>

          <View style={styles.loginPrompt}>
            <Text style={styles.loginPromptText}>Already registered?</Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.loginLink}> Login</Text>
            </TouchableOpacity>
          </View>
          </View>
        </ScrollView>
      )}
    </Formik>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: colors.page,
  },
  card: {
    width: '100%',
    maxWidth: 480,
    padding: 22,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  eyebrow: {
    color: '#49876d',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    fontFamily: 'Lato-Regular',
  },
  text: {
    fontFamily: 'Lato-Regular',
    fontSize: 27,
    fontWeight: '700',
    marginTop: 6,
    marginBottom: 4,
    color: colors.greenDark,
  },
  description: {
    marginTop: 0,
    marginBottom: 15,
    color: colors.muted,
    fontFamily: 'Lato-Regular',
    fontSize: 14,
    lineHeight: 20,
  },
  roleLabel: {
    marginTop: 8,
    marginBottom: 8,
    color: colors.text,
    fontFamily: 'Lato-Regular',
    fontSize: 13,
    fontWeight: '700',
  },
  roleRow: {
    flexDirection: 'row',
    gap: 10,
  },
  roleOption: {
    flex: 1,
    padding: 12,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: colors.greenBorder,
    backgroundColor: colors.surface,
  },
  roleOptionSelected: {
    borderColor: colors.green,
    backgroundColor: '#f1f8ed',
  },
  roleTitle: {
    color: colors.greenDark,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
  roleDescription: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 11,
    fontFamily: 'Lato-Regular',
  },
  textPrivate: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 35,
    justifyContent: 'center',
  },
  color_textPrivate: {
    fontSize: 13,
    fontWeight: '400',
    fontFamily: 'Lato-Regular',
    color: colors.muted,
  },
  policyLink: {
    color: colors.green,
  },
  loginPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  loginPromptText: {
    fontSize: 14,
    fontFamily: 'Lato-Regular',
    color: colors.muted,
  },
  loginLink: {
    color: colors.green,
    fontWeight: '700',
    fontSize: 14,
  },
  errorText: {
    fontSize: 12,
    color: '#b42318',
  },
});
