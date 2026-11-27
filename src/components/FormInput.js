import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { windowHeight } from '../utils/dimensions';
import { colors } from '../styles/theme';

import { AntDesign } from '@react-native-vector-icons/ant-design/static';

const FormInput = ({ labelValue, placeholderText, iconType, ...rest }) => {
  return (
    <View style={styles.inputContainer}>
      <View style={styles.iconStyle}>
        <AntDesign name={iconType} size={25} color="#666" />
      </View>
      <TextInput
        value={labelValue}
        style={styles.input}
        numberOfLines={1}
        placeholder={placeholderText}
        placeholderTextColor="#666"
        {...rest}
      />
    </View>
  );
};

export default FormInput;

const styles = StyleSheet.create({
  inputContainer: {
    marginTop: 8,
    marginBottom: 8,
    width: '100%',
    height: Math.max(48, windowHeight / 15),
    borderColor: colors.greenBorder,
    borderRadius: 9,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  iconStyle: {
    padding: 10,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRightColor: colors.greenBorder,
    borderRightWidth: 1,
    width: 46,
  },
  input: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flex: 1,
    fontSize: 15,
    fontFamily: 'Lato-Regular',
    color: colors.text,
  },
});
