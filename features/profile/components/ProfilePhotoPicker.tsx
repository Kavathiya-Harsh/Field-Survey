import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Camera, Image as ImageIcon, Trash2, X } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius } from '@/theme';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';

interface ProfilePhotoPickerProps {
  visible: boolean;
  onClose: () => void;
  onPhotoSelected: (uri: string | null) => void;
}

export const ProfilePhotoPicker: React.FC<ProfilePhotoPickerProps> = ({
  visible,
  onClose,
  onPhotoSelected,
}) => {
  const { colors } = useTheme();

  const handleProcessImage = async (uri: string) => {
    try {
      const manipResult = await ImageManipulator.manipulateAsync(
        uri,
        [{ resize: { width: 400, height: 400 } }], // Crop logic could be added here if needed
        { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
      );
      onPhotoSelected(manipResult.uri);
      onClose();
    } catch (error) {
      console.error('Failed to process image', error);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera permissions to make this work!');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      await handleProcessImage(result.assets[0].uri);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      await handleProcessImage(result.assets[0].uri);
    }
  };

  const removePhoto = () => {
    onPhotoSelected(null);
    onClose();
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Profile Photo" height={340}>
      <View style={styles.container}>
        <TouchableOpacity style={[styles.actionRow, { backgroundColor: colors.background }]} onPress={takePhoto}>
          <View style={[styles.iconWrapper, { backgroundColor: colors.primaryContainer }]}>
            <Camera size={20} color={colors.primary} />
          </View>
          <Text style={[Typography.styles.body, { color: colors.text }]}>Take Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionRow, { backgroundColor: colors.background }]} onPress={pickImage}>
          <View style={[styles.iconWrapper, { backgroundColor: colors.primaryContainer }]}>
            <ImageIcon size={20} color={colors.primary} />
          </View>
          <Text style={[Typography.styles.body, { color: colors.text }]}>Choose from Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionRow, { backgroundColor: colors.background }]} onPress={removePhoto}>
          <View style={[styles.iconWrapper, { backgroundColor: colors.error + '15' }]}>
            <Trash2 size={20} color={colors.error} />
          </View>
          <Text style={[Typography.styles.body, { color: colors.error }]}>Remove Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.cancelBtn, { borderColor: colors.border }]} onPress={onClose}>
          <X size={20} color={colors.textSecondary} style={{ marginRight: 8 }} />
          <Text style={[Typography.styles.body, { color: colors.textSecondary }]}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: Spacing.sm,
    gap: Spacing.sm,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  cancelBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.md,
    marginTop: Spacing.sm,
    borderWidth: 1,
    borderRadius: Radius.md,
  },
});
