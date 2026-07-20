import { Linking, Platform } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Sharing from 'expo-sharing';

export const useMapActions = () => {
  const openInGoogleMaps = (lat: number, lng: number, label?: string) => {
    const url = Platform.select({
      ios: `comgooglemaps://?q=${lat},${lng}`,
      android: `geo:0,0?q=${lat},${lng}(${label || 'Location'})`,
      default: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    });
    
    if (url) {
      Linking.canOpenURL(url).then((supported) => {
        if (supported) {
          Linking.openURL(url);
        } else {
          // Fallback to web URL
          Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`);
        }
      });
    }
  };

  const openInAppleMaps = (lat: number, lng: number, label?: string) => {
    const url = `maps:0,0?q=${label ? encodeURIComponent(label) : 'Location'}&ll=${lat},${lng}`;
    Linking.openURL(url);
  };

  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);
    return true; // We can show a toast in the component
  };

  const shareLocation = async (lat: number, lng: number, address: string, surveyName: string) => {
    try {
      const message = `Survey: ${surveyName}\nAddress: ${address}\nCoordinates: ${lat.toFixed(5)}, ${lng.toFixed(5)}\nGoogle Maps: https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
      
      const isAvailable = await Sharing.isAvailableAsync();
      
      if (isAvailable) {
        // Sharing.shareAsync requires a file URI, not raw text. 
        // For raw text, we typically use React Native's Share.
        const { Share } = await import('react-native');
        await Share.share({ message });
      } else {
        const { Share } = await import('react-native');
        await Share.share({ message });
      }
    } catch (error) {
      console.error('Error sharing location', error);
    }
  };

  return {
    openInGoogleMaps,
    openInAppleMaps,
    copyToClipboard,
    shareLocation
  };
};
