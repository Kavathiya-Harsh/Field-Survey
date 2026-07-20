import * as Location from 'expo-location';
import { AddressDetails, Coordinates } from '../types';

export const requestLocationPermissions = async (): Promise<boolean> => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status === 'granted';
};

export const getCurrentLocation = async (): Promise<{ coordinates: Coordinates; accuracy: number | null }> => {
  const hasPermission = await requestLocationPermissions();
  if (!hasPermission) {
    throw new Error('Location permission not granted');
  }

  try {
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    return {
      coordinates: {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      },
      accuracy: location.coords.accuracy,
    };
  } catch (error) {
    // Fallback: try last known position (works on emulators with no active GPS)
    const lastKnown = await Location.getLastKnownPositionAsync();
    if (lastKnown) {
      return {
        coordinates: {
          latitude: lastKnown.coords.latitude,
          longitude: lastKnown.coords.longitude,
        },
        accuracy: lastKnown.coords.accuracy,
      };
    }
    throw new Error('Current location is unavailable. Please ensure location services are enabled.');
  }
};

export const reverseGeocode = async (coords: Coordinates): Promise<AddressDetails> => {
  try {
    const results = await Location.reverseGeocodeAsync({
      latitude: coords.latitude,
      longitude: coords.longitude,
    });

    if (results && results.length > 0) {
      const address = results[0];
      
      const formattedParts = [
        address.streetNumber,
        address.street,
        address.subregion || address.city,
        address.region,
        address.country,
      ].filter(Boolean);

      return {
        country: address.country || undefined,
        state: address.region || undefined,
        district: address.subregion || undefined,
        city: address.city || undefined,
        village: address.district || undefined, // Often used for smaller areas in expo-location
        postalCode: address.postalCode || undefined,
        street: address.street || undefined,
        landmark: address.name || undefined,
        formattedAddress: formattedParts.join(', '),
      };
    }
    
    return {
      formattedAddress: `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`,
    };
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return {
      formattedAddress: `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`,
    };
  }
};

export const geocodeAddress = async (address: string): Promise<Coordinates | null> => {
  try {
    const results = await Location.geocodeAsync(address);
    if (results && results.length > 0) {
      return {
        latitude: results[0].latitude,
        longitude: results[0].longitude,
      };
    }
    return null;
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
};
