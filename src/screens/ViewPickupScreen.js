import React, { useCallback, useContext, useRef, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome as Icon } from '@react-native-vector-icons/fontawesome/static';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../navigation/AuthProvider';
import FormButton from '../components/FormButton';
import { colors } from '../styles/theme';


const ViewPickupScreen = ({ navigation }) => {
  const { user, refreshPickupRequests } = useContext(AuthContext);
  const refreshPickupRequestsRef = useRef(refreshPickupRequests);
  refreshPickupRequestsRef.current = refreshPickupRequests;
  const [refreshing, setRefreshing] = useState(false);
  const [refreshFailed, setRefreshFailed] = useState(false);
  const pickuparray = user.pickupdata || [];

  const refreshHistory = useCallback(async () => {
    setRefreshing(true);
    setRefreshFailed(false);
    try {
      const pickupdata = await refreshPickupRequestsRef.current();
      if (!pickupdata) {
        setRefreshFailed(true);
      }
    } catch (error) {
      console.error('Unable to refresh pickup history:', error);
      setRefreshFailed(true);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      refreshHistory();
    }, [refreshHistory]),
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.section}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshHistory}
            colors={[colors.green]}
            tintColor={colors.green}
          />
        }>
        <Text style={styles.sectionEyebrow}>YOUR REQUESTS</Text>
        <Text style={styles.sectionTitle}>Pickup history</Text>
        {refreshFailed && (
          <Text style={styles.refreshError}>
            Could not refresh your requests. Pull down to try again.
          </Text>
        )}
        {pickuparray.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No pickup requests yet</Text>
            <Text style={styles.emptyDescription}>
              Create a request when you have dry waste ready for collection.
            </Text>
            <FormButton
              buttonTitle="Create a pickup"
              onPress={() => navigation.navigate('NewPickup')}
            />
          </View>
        )}
        {pickuparray.map(pickup => (
          <View key={pickup.PICKUP_REQUEST_NO} style={styles.sectionBody}>
            <View style={[styles.rowWrapper, styles.rowFirst]}>
              <TouchableOpacity
                accessibilityRole="button"
                onPress={() =>
                  navigation.navigate('PickupDetails', { pickuparray: pickup })
                }
                style={styles.row}>
                <View style={styles.rowContent}>
                  <Text style={styles.rowLabel}>
                    Request #{pickup.PICKUP_REQUEST_NO}
                  </Text>
                  <Text style={styles.rowMeta}>
                    Submitted{' '}
                    {String(pickup.ADD_TS || '').slice(0, 10) || 'date unavailable'}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.status,
                    styles[`status${pickup.PICKUP_STATUS || 'OPEN'}`],
                  ]}>
                  {pickup.PICKUP_STATUS || 'OPEN'}
                </Text>
                <View style={styles.rowSpacer} />
                <Icon color={colors.green} name="angle-right" size={35} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ViewPickupScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.page,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 13,
    paddingRight: 14,
    minHeight: 72,
  },
  rowWrapper: {
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  rowFirst: {
    borderTopWidth: 0,
  },
  rowLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.greenDark,
    fontFamily: 'Lato-Regular',
  },
  rowContent: {
    flexShrink: 1,
  },
  rowMeta: {
    marginTop: 5,
    fontSize: 12,
    color: colors.muted,
    fontFamily: 'Lato-Regular',
  },
  status: {
    marginLeft: 8,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 5,
    overflow: 'hidden',
    color: '#357044',
    backgroundColor: '#edf8eb',
    fontSize: 10,
    fontWeight: '700',
  },
  statusCLAIMED: {
    color: '#856321',
    backgroundColor: '#fbf3dd',
  },
  statusCOMPLETED: {
    color: colors.blue,
    backgroundColor: colors.blueLight,
  },
  statusCANCELLED: {
    color: '#6d7770',
    backgroundColor: '#eff1ef',
  },
  rowSpacer: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
  },
  section: {
    flex: 1,
    padding: 18,
    backgroundColor: colors.page,
  },
  sectionEyebrow: {
    marginBottom: 5,
    marginHorizontal: 3,
    color: '#49876d',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
    fontFamily: 'Lato-Regular',
  },
  sectionTitle: {
    marginBottom: 14,
    marginHorizontal: 3,
    fontSize: 25,
    fontWeight: '700',
    color: colors.greenDark,
    fontFamily: 'Lato-Regular',
  },
  sectionBody: {
    paddingLeft: 13,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 11,
    backgroundColor: colors.surface,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 42,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  emptyTitle: {
    color: colors.greenDark,
    fontWeight: '700',
    fontSize: 17,
    fontFamily: 'Lato-Regular',
  },
  emptyDescription: {
    marginTop: 7,
    color: colors.muted,
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 19,
    fontFamily: 'Lato-Regular',
  },
  refreshError: {
    marginBottom: 12,
    color: colors.danger,
    fontSize: 13,
    fontFamily: 'Lato-Regular',
  },
});