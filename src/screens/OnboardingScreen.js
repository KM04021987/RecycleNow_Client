import React, { useMemo } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

import Onboarding from 'react-native-onboarding-swiper';

const Dots = ({ selected }) => {
  return (
    <View style={[styles.dot, selected && styles.selectedDot]} />
  );
}

const Skip = ({ ...props }) => (
  <TouchableOpacity style={styles.button} {...props}>
    <Text style={[styles.buttonText, styles.skipText]}>Skip</Text>
  </TouchableOpacity>
);

const Next = ({ ...props }) => (
  <TouchableOpacity style={styles.button} {...props}>
    <Text style={[styles.buttonText, styles.nextText]}>Next</Text>
  </TouchableOpacity>
);

const Done = ({ ...props }) => (
  <TouchableOpacity style={styles.button} {...props}>
    <Text style={[styles.buttonText, styles.doneText]}>Done</Text>
  </TouchableOpacity>
);

const OnboardingScreen = ({ navigation }) => {
  const pages = useMemo(() => [
    {
      backgroundColor: '#a6e4d0',
      image: <Image source={require('../assets/welcome.webp')} style={styles.image} />,
      title: 'Welcome',
      subtitle: "Let's make recycling smarter so dry waste can be recycled instead of sent to landfills. RecycleNow is free to use; no payments are made through the app.",
    },
    {
      backgroundColor: '#fdeb93',
      image: <Image source={require('../assets/landfill.jpg')} style={styles.image} />,
      title: 'Landfill',
      subtitle: 'Landfills grow when wet and dry waste are disposed of together. As a result, less dry waste can be recycled.',
    },
    {
      backgroundColor: '#e9bcbe',
      image: <Image source={require('../assets/segregate.webp')} style={styles.image} />,
      title: 'Segregate',
      subtitle: 'Separate wet and dry waste. Store dry waste at home or work, then take it to a recycling facility.',
    },
    {
      backgroundColor: '#a6e4d0',
      image: <Image source={require('../assets/donor.jpeg')} style={styles.image} />,
      title: 'Donor',
      subtitle: 'Store dry waste at home or work, then create a pickup request in the app.',
    },
    {
      backgroundColor: '#fdeb93',
      image: <Image source={require('../assets/receiver.jpg')} style={styles.image} />,
      title: 'Receiver',
      subtitle: 'Recyclers can use this app to view donor requests and collect dry waste from the listed address.',
    },
    {
      backgroundColor: '#e9bcbe',
      title: 'Things which can be recycled?',
      subtitle: 'Please check the next few pages to learn more.',
    },
    {
      backgroundColor: '#a6e4d0',
      image: <Image source={require('../assets/PlasticBottles.webp')} style={styles.image} />,
      title: 'Single-use plastic bottles',
    },
    {
      backgroundColor: '#fdeb93',
      image: <Image source={require('../assets/PlasticWrappers.jpg')} style={styles.image} />,
      title: 'Plastic wrappers',
    },
    {
      backgroundColor: '#e9bcbe',
      image: <Image source={require('../assets/PlasticBags.jpg')} style={styles.image} />,
      title: 'Single-use plastic bags',
    },
    {
      backgroundColor: '#a6e4d0',
      image: <Image source={require('../assets/GlassBottles.jpg')} style={styles.image} />,
      title: 'Glass bottles',
    },
    {
      backgroundColor: '#fdeb93',
      image: <Image source={require('../assets/MetalCans.jpg')} style={styles.image} />,
      title: 'Metal cans',
    },
    {
      backgroundColor: '#e9bcbe',
      image: <Image source={require('../assets/Paper.jpg')} style={styles.image} />,
      title: 'Paper',
    },
    {
      backgroundColor: '#a6e4d0',
      image: <Image source={require('../assets/PaperBox.jpg')} style={styles.image} />,
      title: 'Paper boxes',
    },
    {
      backgroundColor: '#fdeb93',
      image: <Image source={require('../assets/Thermocol.png')} style={styles.image} />,
      title: 'Clean, dry thermocol',
    },
    {
      backgroundColor: '#e9bcbe',
      image: <Image source={require('../assets/ElectronicWaste.jpg')} style={styles.image} />,
      title: 'Electronic waste',
    },
    {
      backgroundColor: '#fdeb93',
      image: <Image source={require('../assets/Others.jpg')} style={styles.image} />,
      title: 'Other dry waste',
    },
    {
      backgroundColor: '#e9bcbe',
      title: 'How to use this app?',
      subtitle: "It's simple. The next three pages will explain the process.",
    },
    {
      backgroundColor: '#a6e4d0',
      image: <Image source={require('../assets/segregate.webp')} style={styles.image} />,
      title: "1. Separate wet and dry waste (donor's responsibility)",
      subtitle: 'Start by separating household waste. Collect dry items such as plastic, paper, thermocol, and metal for a few weeks. Keep wet waste, such as kitchen scraps and diapers, separate.',
    },
    {
      backgroundColor: '#fdeb93',
      image: <Image source={require('../assets/donor.jpeg')} style={styles.image} />,
      title: '2. Request a pickup (donor responsibility)',
      subtitle: 'When you have enough dry waste, submit a pickup request with the correct address and phone number.',
    },
    {
      backgroundColor: '#e9bcbe',
      image: <Image source={require('../assets/receiver.jpg')} style={styles.image} />,
      title: '3. Collect dry waste from the donor (receiver responsibility)',
      subtitle: 'Receivers can search pickup requests by location. If interested, they can contact the donor and arrange to collect the materials.',
    },
    {
      backgroundColor: '#a6e4d0',
      title: 'Get started!',
    },
  ], []);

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
  image: {
    width: '100%',
    height: 300,
  },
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