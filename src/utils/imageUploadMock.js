import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';

export async function pickImagesAsync() {
    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        quality: 0.7,
        base64: false,
    });

    if (result.canceled) return [];
    // result.assets is an array
    return result.assets.map(a => ({ uri: a.uri }));
}

// Mock upload: just return local uri or convert to base64 if requested
export async function mockUploadImage(file) {
    // In a real app you'd upload to Firebase Storage and return the download URL.
    // For the mock, we'll return the local file uri.
    return file.uri;
}

export default { pickImagesAsync, mockUploadImage };
