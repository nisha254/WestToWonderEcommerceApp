import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  Platform,
  KeyboardAvoidingView,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import CategorySelectorModal from '../components/CategorySelectorModal';
import categories from '../data/categories'; // Your categories data
import { COLORS } from '../theme';

const ItemDetailsScreen = ({ navigation }) => {
  const [images, setImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [itemName, setItemName] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [itemUsed, setItemUsed] = useState('');
  const [description, setDescription] = useState('');

  // Modal states
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showSubCategoryModal, setShowSubCategoryModal] = useState(false);

  const MAX_IMAGES = 5;

  // Request permissions
  const requestPermissions = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Sorry, we need camera roll permissions to upload images!');
        return false;
      }
    }
    return true;
  };

  // Pick image from gallery
  const pickImage = async () => {
    if (images.length >= MAX_IMAGES) {
      Alert.alert('Limit Reached', `You can only upload up to ${MAX_IMAGES} images`);
      return;
    }

    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        setImages([...images, result.assets[0].uri]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  // Remove image
  const removeImage = (index) => {
    Alert.alert(
      'Remove Image',
      'Are you sure you want to remove this image?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            const newImages = images.filter((_, i) => i !== index);
            setImages(newImages);
          },
        },
      ]
    );
  };

  // Handle category selection
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedSubCategory(''); // Reset subcategory when category changes
  };

  // Handle subcategory selection
  const handleSubCategorySelect = (subCategory) => {
    setSelectedSubCategory(subCategory);
  };

  // Handle subcategory field click
  const handleSubCategoryClick = () => {
    if (!selectedCategory) {
      Alert.alert('Select Category First', 'Please select a category before choosing a sub category');
      return;
    }
    setShowSubCategoryModal(true);
  };

  // Handle upload
  const handleUpload = () => {
    if (images.length === 0) {
      Alert.alert('Error', 'Please upload at least one image');
      return;
    }
    if (!selectedCategory) {
      Alert.alert('Error', 'Please select a category');
      return;
    }
    if (!selectedSubCategory) {
      Alert.alert('Error', 'Please select a sub category');
      return;
    }
    if (!itemName.trim()) {
      Alert.alert('Error', 'Please enter item name');
      return;
    }
    if (!sellingPrice.trim()) {
      Alert.alert('Error', 'Please enter selling price');
      return;
    }

    // Handle form submission here
    const itemData = {
      images,
      category: selectedCategory.title,
      categoryId: selectedCategory.id,
      subCategory: selectedSubCategory,
      itemName,
      sellingPrice,
      itemUsed,
      description,
    };

    console.log('Item Data:', itemData);
    Alert.alert('Success', 'Item uploaded successfully!');

    // Reset form or navigate back
    // navigation.goBack();
  };

  // Render image upload boxes
  const renderImageBoxes = () => {
    const boxes = [];
    const totalBoxes = Math.min(MAX_IMAGES, images.length + 1);

    for (let i = 0; i < totalBoxes; i++) {
      if (i < images.length) {
        // Show uploaded image
        boxes.push(
          <TouchableOpacity
            key={i}
            style={styles.imageBox}
            onPress={() => removeImage(i)}
            activeOpacity={0.8}
          >
            <Image source={{ uri: images[i] }} style={styles.uploadedImage} />
            <View style={styles.removeIconContainer}>
              <Ionicons name="close-circle" size={24} color="#ff4444" />
            </View>
          </TouchableOpacity>
        );
      } else if (images.length < MAX_IMAGES) {
        // Show empty upload box
        boxes.push(
          <TouchableOpacity
            key={i}
            style={styles.imageBox}
            onPress={pickImage}
            activeOpacity={0.7}
          >
            <View style={styles.cameraIconContainer}>
              <Ionicons name="camera" size={28} color="#fff" />
            </View>
          </TouchableOpacity>
        );
      }
    }

    return boxes;
  };

  return (
     <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Item details</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Image Upload Section */}
        <View style={styles.imageUploadSection}>
          {renderImageBoxes()}
        </View>

        {/* Category Section */}
        <Text style={styles.label}>Category</Text>
        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowCategoryModal(true)}
        >
          <Text style={selectedCategory ? styles.inputText : styles.placeholderText}>
            {selectedCategory ? selectedCategory.title : 'Select Category'}
          </Text>
          <Ionicons name="chevron-down" size={20} color="#999" />
        </TouchableOpacity>

        {/* Sub Category */}
        <TouchableOpacity
          style={styles.input}
          onPress={handleSubCategoryClick}
        >
          <Text style={selectedSubCategory ? styles.inputText : styles.placeholderText}>
            {selectedSubCategory || 'Select Sub Category'}
          </Text>
          <Ionicons name="chevron-down" size={20} color="#999" />
        </TouchableOpacity>

        {/* Item Name */}
        <Text style={styles.label}>Item name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Item Name"
          placeholderTextColor="#999"
          value={itemName}
          onChangeText={setItemName}
        />

        {/* Selling Price */}
        <Text style={styles.label}>Selling Price</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Selling Price"
          placeholderTextColor="#999"
          value={sellingPrice}
          onChangeText={setSellingPrice}
          keyboardType="numeric"
        />

        {/* Item Used */}
        <Text style={styles.label}>Item used</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter how much item used"
          placeholderTextColor="#999"
          value={itemUsed}
          onChangeText={setItemUsed}
        />

        {/* Description */}
        <Text style={styles.label}>Items short Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter item details"
          placeholderTextColor="#999"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        {/* Upload Button */}
        <TouchableOpacity style={styles.uploadButton} onPress={handleUpload}>
          <Text style={styles.uploadButtonText}>Upload</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Category Selector Modal */}
      <CategorySelectorModal
        visible={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        categories={categories}
        onSelect={handleCategorySelect}
        type="category"
      />

      {/* Sub Category Selector Modal */}
      <CategorySelectorModal
        visible={showSubCategoryModal}
        onClose={() => setShowSubCategoryModal(false)}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={handleSubCategorySelect}
        type="subcategory"
      />
    </View>
     </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginLeft: 12,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  imageUploadSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
    gap: 12,
  },
  imageBox: {
    width: 100,
    height: 100,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  cameraIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.darkGreen,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removeIconContainer: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  label: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
    marginTop: 4,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    fontSize: 14,
    color: '#333',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  placeholderText: {
    fontSize: 14,
    color: '#999',
    flex: 1,
  },
  textArea: {
    height: 120,
    paddingTop: 16,
    textAlignVertical: 'top',
  },
  uploadButton: {
    backgroundColor: COLORS.darkGreen,
    borderRadius: 8,
    padding: 18,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ItemDetailsScreen;