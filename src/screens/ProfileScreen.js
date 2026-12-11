import React, { useContext } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import { AuthContext } from '../navigation/AuthProvider';
import FormButton from '../components/FormButton';
import { colors } from '../styles/theme';

const formatAccountNumber = account =>
  account == null ? '' : String(account).padStart(6, '0');

const ProfileScreen = () => {
  const { logout, loading, user } = useContext(AuthContext);
  const name = user?.user?.FULLNAME || 'RecycleNow member';
  const isDonor = user?.usertype === 'D';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Spinner visible={loading} />
      <View style={styles.heading}>
        <Text style={styles.eyebrow}>YOUR ACCOUNT</Text>
        <Text style={styles.title}>Profile</Text>
      </View>
      <View style={styles.card}>
        <View style={styles.identity}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.identityText}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.role}>{isDonor ? 'Donor account' : 'Receiver account'}</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.accountRow}>
          <Text style={styles.accountLabel}>Account number</Text>
          <Text style={styles.accountValue}>
            {formatAccountNumber(user?.user?.ACCOUNT)}
          </Text>
        </View>
      </View>
      <FormButton buttonTitle="Sign out" onPress={logout} />
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 18,
    backgroundColor: colors.page,
  },
  heading: {
    marginBottom: 18,
  },
  eyebrow: {
    color: '#49876d',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    fontFamily: 'Lato-Regular',
  },
  title: {
    marginTop: 5,
    color: colors.greenDark,
    fontSize: 27,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
  card: {
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 29,
    backgroundColor: '#ddf1d8',
  },
  avatarText: {
    color: '#205d3f',
    fontSize: 22,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
  identityText: {
    flex: 1,
    marginLeft: 15,
  },
  name: {
    color: '#344f3d',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
  role: {
    marginTop: 5,
    color: colors.muted,
    fontSize: 13,
    fontFamily: 'Lato-Regular',
  },
  divider: {
    height: 1,
    marginVertical: 18,
    backgroundColor: colors.border,
  },
  accountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  accountLabel: {
    color: colors.muted,
    fontSize: 13,
    fontFamily: 'Lato-Regular',
  },
  accountValue: {
    color: colors.greenDark,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
});
