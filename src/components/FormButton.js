import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { windowHeight } from '../utils/dimensions';
import { colors } from '../styles/theme';

const FormButton = ({ buttonTitle, disabled, ...rest }) => {
  return (
    <TouchableOpacity
      style={[styles.buttonContainer, disabled && styles.buttonDisabled]}
      activeOpacity={0.82}
      disabled={disabled}
      {...rest}>
      <Text style={styles.buttonText}>{buttonTitle}</Text>
    </TouchableOpacity>
  );
};

export default FormButton;

const styles = StyleSheet.create({
  buttonContainer: {
    marginTop: 12,
    width: '100%',
    minHeight: Math.max(48, windowHeight / 15),
    backgroundColor: colors.green,
    paddingHorizontal: 18,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'Lato-Regular',
  },
});
