import { useState, useCallback } from 'react';
import { LocationData, LocationMethod, Coordinates } from '../types';
import { getCurrentLocation, reverseGeocode, geocodeAddress } from '../services/geocoding.service';
import { useLocationStore } from '../store/locationStore';

export const useLocation = (initialLocation?: LocationData) => {
  const [location, setLocation] = useState<LocationData | null>(initialLocation || null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { addRecent } = useLocationStore();

  const handleLocationSet = useCallback(
    async (coords: Coordinates, method: LocationMethod, accuracy?: number | null) => {
      setIsLoading(true);
      setError(null);
      try {
        const addressDetails = await reverseGeocode(coords);
        
        const newLocation: LocationData = {
          latitude: coords.latitude,
          longitude: coords.longitude,
          method,
          accuracy: accuracy ?? null,
          addressDetails,
          timestamp: Date.now(),
        };
        
        setLocation(newLocation);
        
        // Add to recents automatically if it's not a recent or favorite selection
        if (method !== 'recent' && method !== 'favorite') {
          addRecent({
            ...newLocation,
            name: addressDetails.formattedAddress || 'Unknown Location',
          });
        }
      } catch (err) {
        setError('Failed to fetch address details.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    },
    [addRecent]
  );

  const fetchGpsLocation = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { coordinates, accuracy } = await getCurrentLocation();
      await handleLocationSet(coordinates, 'gps', accuracy);
    } catch (err) {
      setError('Could not get current location. Please ensure permissions are granted.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [handleLocationSet]);

  const searchByAddress = useCallback(async (address: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const coordinates = await geocodeAddress(address);
      if (coordinates) {
        await handleLocationSet(coordinates, 'search');
      } else {
        setError('Could not find coordinates for this address.');
      }
    } catch (err) {
      setError('Error searching address.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [handleLocationSet]);

  return {
    location,
    setLocation, // for manual overrides without fetching address
    isLoading,
    error,
    fetchGpsLocation,
    searchByAddress,
    handleLocationSet,
  };
};
