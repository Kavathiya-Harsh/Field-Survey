import React, { useState, useRef, useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, StatusBar, Alert } from 'react-native';
import { CameraView, useCameraPermissions, CameraType } from 'expo-camera';
import Animated, { FadeIn, FadeOut, useSharedValue, useAnimatedStyle, withSequence, withTiming } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius } from '@/theme';
import { Image } from 'react-native';

interface CameraCaptureProps {
  visible: boolean;
  onCapture: (uri: string) => void;
  onClose: () => void;
}

export function CameraCapture({ visible, onCapture, onClose }: CameraCaptureProps) {
  const { colors } = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const [flash, setFlash] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [capturedUri, setCapturedUri] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  // Capture flash animation
  const flashOpacity = useSharedValue(0);
  const flashStyle = useAnimatedStyle(() => ({
    opacity: flashOpacity.value,
  }));

  const handleCapture = useCallback(async () => {
    if (!cameraRef.current || isCapturing) return;
    setIsCapturing(true);

    // Flash animation
    flashOpacity.value = withSequence(
      withTiming(1, { duration: 50 }),
      withTiming(0, { duration: 200 })
    );

    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      if (photo) {
        setCapturedUri(photo.uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to capture photo. Please try again.');
    }
    setIsCapturing(false);
  }, [isCapturing]);

  const handleAccept = useCallback(() => {
    if (capturedUri) {
      onCapture(capturedUri);
      setCapturedUri(null);
    }
  }, [capturedUri, onCapture]);

  const handleRetake = useCallback(() => {
    setCapturedUri(null);
  }, []);

  if (!visible) return null;

  // Permission not yet loaded
  if (!permission) return null;

  // Permission denied
  if (!permission.granted) {
    return (
      <View style={[styles.fullScreen, { backgroundColor: '#000' }]}>
        <StatusBar barStyle="light-content" />
        <View style={styles.permissionContainer}>
          <View style={[styles.permissionIcon, { backgroundColor: colors.primary + '20' }]}>
            <Ionicons name="camera" size={48} color={colors.primary} />
          </View>
          <Text style={styles.permissionTitle}>Camera Access Required</Text>
          <Text style={styles.permissionDesc}>
            We need camera access to capture field inspection photos for your survey.
          </Text>
          <TouchableOpacity
            style={[styles.permissionBtn, { backgroundColor: colors.primary }]}
            onPress={requestPermission}
          >
            <Text style={styles.permissionBtnText}>Grant Permission</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelLink} onPress={onClose}>
            <Text style={[styles.cancelText, { color: colors.textTertiary }]}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Preview captured photo
  if (capturedUri) {
    return (
      <View style={[styles.fullScreen, { backgroundColor: '#000' }]}>
        <StatusBar barStyle="light-content" />
        <Image source={{ uri: capturedUri }} style={StyleSheet.absoluteFillObject} resizeMode="contain" />
        
        <View style={styles.previewTopBar}>
          <Text style={styles.previewTitle}>Review Photo</Text>
        </View>

        <View style={styles.previewBottomBar}>
          <TouchableOpacity style={styles.previewAction} onPress={handleRetake}>
            <Ionicons name="refresh" size={28} color="#ffffff" />
            <Text style={styles.previewActionText}>Retake</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.acceptBtn, { backgroundColor: colors.success }]} onPress={handleAccept}>
            <Ionicons name="checkmark" size={32} color="#ffffff" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.previewAction} onPress={onClose}>
            <Ionicons name="close" size={28} color="#ffffff" />
            <Text style={styles.previewActionText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Camera View
  return (
    <View style={[styles.fullScreen, { backgroundColor: '#000' }]}>
      <StatusBar barStyle="light-content" />
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFillObject}
        facing={facing}
        flash={flash ? 'on' : 'off'}
      />

      {/* Grid Overlay */}
      {showGrid && (
        <View style={styles.gridOverlay} pointerEvents="none">
          <View style={[styles.gridLineH, { top: '33.33%' }]} />
          <View style={[styles.gridLineH, { top: '66.66%' }]} />
          <View style={[styles.gridLineV, { left: '33.33%' }]} />
          <View style={[styles.gridLineV, { left: '66.66%' }]} />
        </View>
      )}

      {/* Capture Flash */}
      <Animated.View style={[styles.captureFlash, flashStyle]} pointerEvents="none" />

      {/* Top Controls */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.topBtn} onPress={onClose}>
          <Ionicons name="close" size={28} color="#ffffff" />
        </TouchableOpacity>
        
        <View style={styles.topCenterGroup}>
          <TouchableOpacity style={styles.topBtn} onPress={() => setFlash(f => !f)}>
            <Ionicons name={flash ? 'flash' : 'flash-off'} size={22} color={flash ? '#FBBF24' : '#ffffff'} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.topBtn} onPress={() => setShowGrid(g => !g)}>
            <Ionicons name="grid" size={22} color={showGrid ? '#ffffff' : '#ffffff80'} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Controls */}
      <View style={styles.bottomBar}>
        <View style={{ width: 48 }} />

        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.captureBtn}
          onPress={handleCapture}
          disabled={isCapturing}
        >
          <View style={[styles.captureInner, isCapturing && { opacity: 0.5 }]} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.switchBtn}
          onPress={() => setFacing(f => f === 'back' ? 'front' : 'back')}
        >
          <Ionicons name="camera-reverse" size={28} color="#ffffff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreen: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
  },
  // Permission
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xxl,
  },
  permissionIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  permissionTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  permissionDesc: {
    color: '#94A3B8',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xxl,
  },
  permissionBtn: {
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.button,
  },
  permissionBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelLink: {
    marginTop: Spacing.lg,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '500',
  },
  // Grid
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  gridLineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 0.5,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  gridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 0.5,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  captureFlash: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#ffffff',
  },
  // Top Bar
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 60,
    paddingHorizontal: Spacing.lg,
  },
  topBtn: {
    padding: Spacing.sm,
  },
  topCenterGroup: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  // Bottom Bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 50,
    paddingTop: Spacing.xl,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  captureBtn: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderWidth: 4,
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#ffffff',
  },
  switchBtn: {
    padding: Spacing.sm,
  },
  // Preview
  previewTopBar: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  previewTitle: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '600',
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  previewBottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 50,
    paddingTop: Spacing.xl,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  previewAction: {
    alignItems: 'center',
  },
  previewActionText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  acceptBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
