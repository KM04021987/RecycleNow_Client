import React, { useContext } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import { AuthContext } from '../navigation/AuthProvider';
import { colors } from '../styles/theme';

const HomeScreen = ({ navigation }) => {
  const { user, loading } = useContext(AuthContext);
  const isDonor = user.usertype === 'D';
  const name = user?.user?.FULLNAME || 'there';
  const pickupCount = user?.pickupdata?.length || 0;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Spinner visible={loading} />
      <View style={styles.banner}>
        <Text style={styles.eyebrow}>
          {isDonor ? 'DONOR DASHBOARD' : 'RECEIVER DASHBOARD'}
        </Text>
        <Text style={styles.bannerTitle}>Welcome, {name}.</Text>
        <Text style={styles.bannerDescription}>
          {isDonor
            ? 'Ready to give your dry waste a new life?'
            : 'Find nearby requests and help recyclables reach the right place.'}
        </Text>
        <Text style={styles.bannerSymbol} accessibilityElementsHidden>♻</Text>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionEyebrow}>GET STARTED</Text>
        <Text style={styles.sectionTitle}>
          {isDonor ? 'Your recycling activity' : 'Collect recyclables nearby'}
        </Text>
      </View>

      {isDonor ? (
        <View>
          <TouchableOpacity
            activeOpacity={0.86}
            style={[styles.actionCard, styles.primaryCard]}
            onPress={() => navigation.navigate('NewPickup')}>
            <View style={styles.cardIcon}><Text style={styles.cardIconText}>＋</Text></View>
            <Text style={styles.cardEyebrow}>HAVE DRY WASTE READY?</Text>
            <Text style={styles.cardTitle}>Create a pickup request</Text>
            <Text style={styles.cardDescription}>
              Tell local recyclers what you have and where to collect it.
            </Text>
            <Text style={styles.cardAction}>Create a new pickup  →</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.86}
            style={styles.actionCard}
            onPress={() => navigation.navigate('ViewPickup')}>
            <View style={[styles.cardIcon, styles.blueIcon]}>
              <Text style={[styles.cardIconText, styles.blueIconText]}>▤</Text>
            </View>
            <Text style={styles.cardEyebrow}>YOUR ACTIVITY</Text>
            <Text style={styles.cardTitle}>Pickup history</Text>
            <Text style={styles.cardDescription}>
              {pickupCount
                ? `${pickupCount} recent request${pickupCount === 1 ? '' : 's'} on your account.`
                : 'Your submitted requests will appear here.'}
            </Text>
            <Text style={styles.cardAction}>View pickup history  →</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.actionCard}
          onPress={() => navigation.navigate('ReceiverPickups')}>
          <View style={[styles.cardIcon, styles.blueIcon]}>
            <Text style={[styles.cardIconText, styles.blueIconText]}>⌕</Text>
          </View>
          <Text style={styles.cardEyebrow}>LOCAL RECYCLING</Text>
          <Text style={styles.cardTitle}>Pickup requests in your area</Text>
          <Text style={styles.cardDescription}>
            Search by country, state, and city. Request contact with a donor before visiting.
          </Text>
          <Text style={styles.cardAction}>Find local pickups  →</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 18,
    backgroundColor: colors.page,
  },
  banner: {
    position: 'relative',
    overflow: 'hidden',
    minHeight: 180,
    justifyContent: 'center',
    borderRadius: 16,
    padding: 23,
    backgroundColor: '#1d6848',
  },
  eyebrow: {
    color: '#c9edaa',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    fontFamily: 'Lato-Regular',
  },
  bannerTitle: {
    marginTop: 9,
    color: colors.surface,
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    fontFamily: 'Lato-Regular',
  },
  bannerDescription: {
    maxWidth: '85%',
    marginTop: 8,
    color: 'rgba(255,255,255,0.82)',
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Lato-Regular',
  },
  bannerSymbol: {
    position: 'absolute',
    right: -3,
    bottom: -27,
    color: 'rgba(219,255,184,0.24)',
    fontSize: 112,
  },
  sectionHeading: {
    marginTop: 26,
    marginBottom: 13,
  },
  sectionEyebrow: {
    color: '#49876d',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
    fontFamily: 'Lato-Regular',
  },
  sectionTitle: {
    marginTop: 5,
    color: colors.greenDark,
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
  actionCard: {
    marginBottom: 13,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.surface,
  },
  primaryCard: {
    backgroundColor: '#f8fff2',
  },
  cardIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.greenLight,
  },
  cardIconText: {
    color: '#21613f',
    fontSize: 24,
    fontWeight: '600',
  },
  blueIcon: {
    backgroundColor: colors.blueLight,
  },
  blueIconText: {
    color: colors.blue,
  },
  cardEyebrow: {
    marginTop: 18,
    color: '#59836a',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
    fontFamily: 'Lato-Regular',
  },
  cardTitle: {
    marginTop: 6,
    color: '#233d30',
    fontSize: 19,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
  cardDescription: {
    marginTop: 7,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    fontFamily: 'Lato-Regular',
  },
  cardAction: {
    marginTop: 17,
    color: colors.green,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
});
