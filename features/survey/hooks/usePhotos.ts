import { useState, useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';
import { PhotoData } from '@/features/survey/types';

const MAX_PHOTOS = 10;

function generatePhotoId(): string {
  return `photo-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
}

export function usePhotos(initialPhotos: PhotoData[] = []) {
  const [photos, setPhotos] = useState<PhotoData[]>(initialPhotos);
  const [showCamera, setShowCamera] = useState(false);

  const addPhotoFromUri = useCallback((uri: string) => {
    if (photos.length >= MAX_PHOTOS) {
      Alert.alert('Limit Reached', `You can add a maximum of ${MAX_PHOTOS} photos per survey.`);
      return;
    }

    const newPhoto: PhotoData = {
      id: generatePhotoId(),
      uri,
      capturedAt: Date.now(),
    };

    const updated = [...photos, newPhoto];
    setPhotos(updated);
    return updated;
  }, [photos]);

  const removePhoto = useCallback((photoId: string) => {
    const updated = photos.filter(p => p.id !== photoId);
    setPhotos(updated);
    return updated;
  }, [photos]);

  const openCamera = useCallback(() => {
    setShowCamera(true);
  }, []);

  const closeCamera = useCallback(() => {
    setShowCamera(false);
  }, []);

  const handleCameraCapture = useCallback((uri: string) => {
    const updated = addPhotoFromUri(uri);
    setShowCamera(false);
    return updated;
  }, [addPhotoFromUri]);

  const openGallery = useCallback(async () => {
    const remaining = MAX_PHOTOS - photos.length;
    if (remaining <= 0) {
      Alert.alert('Limit Reached', `You can add a maximum of ${MAX_PHOTOS} photos per survey.`);
      return undefined;
    }

    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'We need access to your photo library to select images.');
      return undefined;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: remaining,
      quality: 0.8,
    });

    if (result.canceled) return undefined;

    const newPhotos: PhotoData[] = result.assets.map((asset: ImagePicker.ImagePickerAsset) => ({
      id: generatePhotoId(),
      uri: asset.uri,
      capturedAt: Date.now(),
      width: asset.width,
      height: asset.height,
      size: asset.fileSize,
    }));

    const updated = [...photos, ...newPhotos];
    setPhotos(updated);
    return updated;
  }, [photos]);

  return {
    photos,
    setPhotos,
    showCamera,
    addPhotoFromUri,
    removePhoto,
    openCamera,
    closeCamera,
    handleCameraCapture,
    openGallery,
    canAddMore: photos.length < MAX_PHOTOS,
    maxPhotos: MAX_PHOTOS,
  };
}
