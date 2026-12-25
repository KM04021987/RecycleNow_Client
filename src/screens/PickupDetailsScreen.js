import React, { useContext, useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import FormButton from '../components/FormButton';
import { AuthContext } from '../navigation/AuthProvider';
import { colors } from '../styles/theme';

const formatWasteValue = value => {
  const normalized = String(value ?? '').trim();
  return normalized === '' || normalized === '0' ? 'None' : value;
};

const PickupDetailsScreen = ({ navigation }) => {
  const route = useRoute();
  const [pickupRecord, setPickupRecord] = useState(route.params.pickuparray);
  const [contactRequests, setContactRequests] = useState(null);
  const [actionInProgress, setActionInProgress] = useState(false);
  const {
    user,
    getPickupContactRequests,
    decidePickupContactRequest,
    cancelPickup,
    refreshPickupRequests,
  } = useContext(AuthContext);
  const isDonor = user.usertype === 'D';
  const requestNo = pickupRecord.PICKUP_REQUEST_NO;
  const pickupStatus = pickupRecord.PICKUP_STATUS || 'OPEN';

  useEffect(() => {
    if (!isDonor || !['OPEN', 'CLAIMED', 'COMPLETED'].includes(pickupStatus)) {
      setContactRequests([]);
      return;
    }

    let active = true;
    getPickupContactRequests(requestNo).then(requests => {
      if (active && requests) {
        setContactRequests(requests);
      }
    });

    return () => {
      active = false;
    };
  }, [getPickupContactRequests, isDonor, pickupStatus, requestNo]);

  const refreshDetails = async () => {
    const pickupdata = await refreshPickupRequests();
    const currentRequest = pickupdata?.find(
      item => item.PICKUP_REQUEST_NO === requestNo,
    );
    if (currentRequest) {
      setPickupRecord(currentRequest);
    }

    const requests = await getPickupContactRequests(requestNo);
    if (requests) {
      setContactRequests(requests);
    }
  };

  const handleContactDecision = async (receiverAccount, decision) => {
    setActionInProgress(true);
    try {
      const result = await decidePickupContactRequest(
        requestNo,
        receiverAccount,
        decision,
      );
      if (result) {
        await refreshDetails();
      }
    } finally {
      setActionInProgress(false);
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancel pickup request?',
      'This request will no longer be available to receivers.',
      [
        { text: 'Keep request', style: 'cancel' },
        {
          text: 'Cancel request',
          style: 'destructive',
          onPress: async () => {
            setActionInProgress(true);
            try {
              if (await cancelPickup(requestNo)) {
                await refreshDetails();
              }
            } finally {
              setActionInProgress(false);
            }
          },
        },
      ],
    );
  };

  const submittedAt = String(pickupRecord.ADD_TS || '');

  return (
    <SafeAreaView>
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.heading}>
            <Text style={styles.eyebrow}>PICKUP REQUEST</Text>
            <View style={styles.headingRow}>
              <Text style={styles.title}>Request #{requestNo}</Text>
              <Text style={[styles.status, styles[`status${pickupStatus}`]]}>
                {pickupStatus}
              </Text>
            </View>
            <Text style={styles.submitted}>
              Submitted {submittedAt.slice(0, 10)} {submittedAt.slice(11, 19)}
            </Text>
          </View>

          <View style={styles.detailCard}>
            <Text style={styles.cardTitle}>Dry waste</Text>
            <Text style={styles.detailText}>Plastic bottles: {formatWasteValue(pickupRecord.PLASTIC_BOTTLE)}</Text>
            <Text style={styles.detailText}>Plastic wrappers: {formatWasteValue(pickupRecord.PLASTIC_WRAPPER)}</Text>
            <Text style={styles.detailText}>Glass: {formatWasteValue(pickupRecord.GLASS_BOTTLE)}</Text>
            <Text style={styles.detailText}>Metal: {formatWasteValue(pickupRecord.METAL_CANS)}</Text>
            <Text style={styles.detailText}>Paper: {formatWasteValue(pickupRecord.PAPER_WASTE)}</Text>
            <Text style={styles.detailText}>Other: {formatWasteValue(pickupRecord.OTHER_WASTE)}</Text>
            <Text style={styles.detailText}>Electronics waste: {formatWasteValue(pickupRecord.ELECTRONIC_WASTE)}</Text>
            <Text style={styles.detailText}>Batteries: {formatWasteValue(pickupRecord.BATTERY_WASTE)}</Text>
          </View>

          <View style={styles.detailCard}>
            <Text style={styles.cardTitle}>Pickup location</Text>
            <Text style={styles.detailText}>{pickupRecord.DONOR_ADDRESS}</Text>
            <Text style={styles.detailText}>
              {pickupRecord.DONOR_CITY}, {pickupRecord.DONOR_STATE},{' '}
              {pickupRecord.DONOR_COUNTRY}
            </Text>
            <Text style={styles.detailText}>{pickupRecord.DONOR_PIN_OR_ZIP}</Text>
            <Text style={styles.detailText}>Contact: {pickupRecord.DONOR_PHONE_NO}</Text>
          </View>

          {isDonor && ['OPEN', 'CLAIMED', 'COMPLETED'].includes(pickupStatus) && (
            <>
              {contactRequests?.map(request => (
                <View
                  key={request.RECEIVER_ACCOUNT}
                  style={styles.contactRequest}>
                  <Text style={styles.line2}>
                    {request.REQUEST_STATUS === 'ACCEPTED'
                      ? `${request.FULLNAME} is the assigned receiver`
                      : `${request.FULLNAME} requested contact`}
                  </Text>
                  <Text style={styles.line2}>
                    {`Receiver phone: ${request.PHONE_NO}`}
                  </Text>
                  {request.REQUEST_STATUS === 'PENDING' && (
                    <View style={styles.decisionRow}>
                      <TouchableOpacity
                        disabled={actionInProgress}
                        onPress={() =>
                          handleContactDecision(request.RECEIVER_ACCOUNT, 'ACCEPT')
                        }>
                        <Text style={styles.acceptAction}>Accept</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        disabled={actionInProgress}
                        onPress={() =>
                          handleContactDecision(request.RECEIVER_ACCOUNT, 'DECLINE')
                        }>
                        <Text style={styles.declineAction}>Decline</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              ))}
              {pickupStatus === 'OPEN' && contactRequests?.length === 0 && (
                <Text style={styles.line2}>No pending contact requests.</Text>
              )}
            </>
          )}

          {isDonor && pickupStatus === 'OPEN' && (
            <FormButton
              buttonTitle="Edit Pickup Details"
              onPress={() =>
                navigation.navigate('EditPickupDetails', {
                  pickuprecord: pickupRecord,
                })
              }
            />
          )}

          {isDonor && ['OPEN', 'CLAIMED'].includes(pickupStatus) && (
            <FormButton
              buttonTitle="Cancel Pickup Request"
              disabled={actionInProgress}
              onPress={handleCancel}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PickupDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 18,
    backgroundColor: colors.page,
  },
  heading: {
    marginBottom: 15,
    padding: 19,
    borderRadius: 14,
    backgroundColor: '#1d6848',
  },
  eyebrow: {
    color: '#c9edaa',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
    fontFamily: 'Lato-Regular',
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 7,
  },
  title: {
    flex: 1,
    color: colors.surface,
    fontSize: 22,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
  status: {
    overflow: 'hidden',
    borderRadius: 13,
    paddingHorizontal: 9,
    paddingVertical: 5,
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
  submitted: {
    marginTop: 6,
    color: 'rgba(255,255,255,0.78)',
    fontSize: 12,
    fontFamily: 'Lato-Regular',
  },
  detailCard: {
    marginBottom: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 11,
    backgroundColor: colors.surface,
  },
  cardTitle: {
    marginBottom: 9,
    color: '#365644',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'Lato-Regular',
  },
  detailText: {
    marginVertical: 3,
    color: '#68776d',
    fontSize: 13,
    lineHeight: 19,
    fontFamily: 'Lato-Regular',
  },
  line2: {
    marginTop: 5,
    color: colors.muted,
    fontSize: 13,
    fontFamily: 'Lato-Regular',
  },
  contactRequest: {
    marginTop: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surface,
  },
  decisionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 24,
    marginTop: 12,
  },
  acceptAction: {
    color: colors.green,
    fontSize: 14,
    fontWeight: '700',
  },
  declineAction: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: '700',
  },
});