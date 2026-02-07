import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  TextInput,
} from 'react-native';
import * as Location from 'expo-location';
import { LocationContext } from '../context/LocationContext';
import { COLORS } from '../theme';

export default function LocationScreen({ navigation }) {
  const { setLocation } = useContext(LocationContext);
  const [showManual, setShowManual] = useState(false);
  const [manualLocation, setManualLocation] = useState('');

  // ✅ Find GPS location
  const findMyLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        alert('Permission denied');
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      const text = `${loc.coords.latitude.toFixed(2)}, ${loc.coords.longitude.toFixed(2)}`;
      setLocation(text);
      navigation.replace('Main');
    } catch (e) {
      console.log(e);
      alert('Failed to get location');
    }
  };

  // ✅ Manual location
  const saveManualLocation = () => {
    if (!manualLocation.trim()) return;
    setLocation(manualLocation.trim());
    setShowManual(false);
    navigation.replace('Main');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>What's your location?</Text>
        <Text style={styles.desc}>
          Enjoy a personalized selling and buying experience by telling us your location
        </Text>

        <TouchableOpacity style={styles.primary} onPress={findMyLocation}>
          <Text style={styles.primaryText}>Find My Location</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondary} onPress={() => setShowManual(true)}>
          <Text style={styles.secondaryText}>Other Location</Text>
        </TouchableOpacity>
      </View>

      {/* Manual Location Modal */}
      <Modal visible={showManual} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Enter your location</Text>

            <TextInput
              placeholder="City, Area, State"
              value={manualLocation}
              onChangeText={setManualLocation}
              style={styles.input}
            />

            <TouchableOpacity style={styles.primary} onPress={saveManualLocation}>
              <Text style={styles.primaryText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowManual(false)}>
              <Text style={{ textAlign: 'center', marginTop: 12, color: '#999' }}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '700', textAlign: 'center' },
  desc: { color: '#666', textAlign: 'center', marginTop: 12, marginBottom: 24 },

  primary: {
    backgroundColor: COLORS.mediumGreen,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 24,
  },
  primaryText: { color: '#fff', fontWeight: '700' },

  secondary: {
    borderWidth: 1,
    borderColor: COLORS.mediumGreen,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 12,
    alignItems: 'center',
    marginHorizontal: 24,
  },
  secondaryText: { color: COLORS.mediumGreen, fontWeight: '600' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
});
