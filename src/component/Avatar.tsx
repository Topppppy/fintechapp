import { supabase } from '@/lib/supabase';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  StyleSheet,
  View
} from 'react-native';

interface Props {
  size: number;
  url: string | null;
  onUpload: (filePath: string) => void;
  showUpload?: boolean;
}

export const Avatar = ({ url, size = 150, onUpload, showUpload }: Props) => {
  const [uploading, setUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const avatarSize = { height: size, width: size };

  useEffect(() => {
    if (url) downloadImage(url);
  }, [url]);

  async function downloadImage(path: string) {
    try {
      const { data, error } = await supabase.storage.from('avatars').download(path);

      if (error) {
        console.log('Error downloading image:', error.message);
        throw error;
      }

      const fr = new FileReader();
      fr.readAsDataURL(data as Blob);
      fr.onload = () => {
        setAvatarUrl(fr.result as string);
      };
    } catch (error) {
      if (error instanceof Error) {
        console.log('Error downloading image:', error.message);
      }
    }
  }

  async function uploadAvatar() {
    try {
      setUploading(true);
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Permission required', 'Please grant permission to access media library.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets.length > 0) {
        const asset = result.assets[0];
        const file = {
          uri: asset.uri,
          name: asset.fileName || `avatar-${Date.now()}.jpg`,
          type: asset.type || 'image/jpeg',
        };

        const response = await fetch(file.uri);
        const blob = await response.blob();

        const filePath = `${Math.random()}-${file.name}`;
        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(filePath, blob, {
            contentType: file.type,
          });

        if (uploadError) {
          throw uploadError;
        }

        onUpload(filePath);
      }
    } catch (error) {
      Alert.alert('Upload failed', (error as Error).message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <View style={styles.avatar}>
      {avatarUrl ? (
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: avatarUrl }}
            accessibilityLabel="Avatar"
            style={[avatarSize, styles.image]}
          />
        </View>
      ) : (
        <View 
        className="justify-center items-center"
        style={[styles.noImage, avatarSize]} />
      )}

      {uploading && (
        <ActivityIndicator
          style={{ position: 'absolute', top: size / 2 - 10, left: size / 2 - 10 }}
          color="white"
        />
      )}

      {showUpload && (
        <Pressable
          onPress={uploadAvatar}
          style={{ position: 'absolute', bottom: 0, right: 0 }}
        >
          <MaterialIcons name="photo-camera" size={24} color="black" />
        </Pressable>
      )}
    </View>
  );
};

export default Avatar;

const styles = StyleSheet.create({
  avatar: {
    overflow: 'hidden',
    maxWidth: '100%',
    position: 'relative',
  },
  imageWrapper: {
    borderRadius: 100,
    overflow: 'hidden',
  },
  image: {
    resizeMode: 'cover',
  },
  noImage: {
    backgroundColor: 'gray',
    borderWidth: 2,
    borderStyle: 'solid',
    borderColor: 'rgb(200,200,200)',
    borderRadius: 100,
  },
});
