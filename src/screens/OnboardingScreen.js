import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

import Onboarding from 'react-native-onboarding-swiper';

const imageStyle = { width: '100%', height: 300 };
const pages = [
  {
    backgroundColor: '#a6e4d0',
    image: <Image source={require('../assets/welcome.webp')} style={imageStyle} />,
    title: 'Welcome to RecycleNow',
    subtitle: 'A free community service that helps keep dry waste out of landfills. No payments are made through the app.',
  },
  {
    backgroundColor: '#fdeb93',
    image: <Image source={require('../assets/segregate.webp')} style={imageStyle} />,
    title: 'Sort dry waste',
    subtitle: 'Keep clean, dry recyclables like paper, plastic, glass, and metal separate from wet waste.',
  },
  {
    backgroundColor: '#e9bcbe',
    image: <Image source={require('../assets/donor.jpeg')} style={imageStyle} />,
    title: 'Donors: request a pickup',
    subtitle: 'Describe your dry waste and confirm the pickup address and contact number.',
  },
  {
    backgroundColor: '#a6e4d0',
    image: <Image source={require('../assets/receiver.jpg')} style={imageStyle} />,
    title: 'Receivers: find local pickups',
    subtitle: 'Search by location, request contact, and arrange collection directly with the donor.',
  },
];

const Dots = ({ selected }) => (
  <View style={[styles.dot, selected && styles.selectedDot]} />
);

const Skip = props => (
  <TouchableOpacity style={styles.button} {...props}>
    <Text style={[styles.buttonText, styles.skipText]}>Skip</Text>
  </TouchableOpacity>
);

const Next = props => (
  <TouchableOpacity style={styles.button} {...props}>
    <Text style={[styles.buttonText, styles.nextText]}>Next</Text>
  </TouchableOpacity>
);

const Done = props => (
  <TouchableOpacity style={styles.button} {...props}>
    <Text style={[styles.buttonText, styles.doneText]}>Done</Text>
  </TouchableOpacity>
);

const OnboardingScreen = ({ navigation }) => {
  return (
    <Onboarding
      SkipButtonComponent={Skip}
      NextButtonComponent={Next}
      DoneButtonComponent={Done}
      DotComponent={Dots}
      onSkip={() => navigation.replace("Login")}
      onDone={() => navigation.navigate("Login")}
      pages={pages}
    />
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  dot: {
    width: 3,
    height: 3,
    marginHorizontal: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  selectedDot: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  button: {
    marginHorizontal: 10,
  },
  buttonText: {
    fontSize: 16,
  },
  skipText: {
    color: 'blue',
  },
  nextText: {
    color: 'blue',
  },
  doneText: {
    color: 'green',
  },
});