import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import SubCategoryScreen from '../screens/SubCategoryScreen';
import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SearchScreen from '../screens/SearchScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import LocationScreen from '../screens/LocationScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import ChatScreen from '../screens/ChatScreen';
import ChatDetailScreen from '../screens/ChatDetailScreen';
import MyAdvertisementScreen from '../screens/MyAdvertisementScreen';
import FeaturedAdsScreen from '../screens/FeaturedAdsScreen';
import SubscriptionScreen from '../screens/SubscriptionScreen';
import EmailAuthScreen from '../screens/EmailAuthScreen';
import CreateListingScreen from '../screens/CreateListingScreen';
import SellerDashboard from '../screens/SellerDashboard';
import OffersScreen from '../screens/OffersScreen';
import OrdersScreen from '../screens/OrdersScreen';
import AdminSellersScreen from '../screens/AdminSellersScreen';
import KYCUploadScreen from '../screens/KYCUploadScreen';
import TransactionHistoryScreen from '../screens/TransactionHistoryScreen';
import MyReviewsScreen from '../screens/MyReviewsScreen';
import LanguageSettingsScreen from '../screens/LanguageSettingsScreen';
import NotificationSettingsScreen from '../screens/NotificationSettingsScreen';
import BlogsScreen from '../screens/BlogsScreen';

import AdminLogin from '../screens/Admin/LoginScreen';
import AdminDashboard from '../screens/Admin/DashboardScreen';
import AdminAddProduct from '../screens/Admin/AddProductScreen';
import AdminProductList from '../screens/Admin/ProductListScreen';
import ManageCategories from '../screens/Admin/ManageCategoriesScreen';
import ManageSubCategories from '../screens/Admin/ManageSubcategoriesScreen';
import ManageProducts from '../screens/Admin/ManageProductsScreen';
import AdminAddEditProduct from '../screens/Admin/AdminAddEditProductScreen';
import AdminProductDetails from '../screens/Admin/AdminProductDetailsScreen';
import PendingOrders from '../screens/Admin/PendingOrdersScreen';
import Users from '../screens/Admin/UsersScreen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
import ItemDetailsScreen from "../screens/ItemDetailsScreen"
import { AuthContext } from '../context/AuthContext';
import EditProfileScreen from '../screens/EditprofileScreen';

function MainTabs() {
    const { user } = useContext(AuthContext);
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    return (
        <View style={{ flex: 1 }}>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarActiveTintColor: '#06b8bb',
                    tabBarInactiveTintColor: '#999',
                    tabBarStyle: {
                        height: 70 + insets.bottom,
                        paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
                        paddingTop: 6,
                        position: 'absolute',
                        backgroundColor: '#fff',
                        borderTopWidth: 1,
                        borderTopColor: '#e0e0e0',
                    },
                    tabBarIcon: ({ color, size }) => {
                        let iconName = 'home-outline';
                        if (route.name === 'Categories') iconName = 'grid-outline';
                        if (route.name === 'Chat') iconName = 'chatbox-outline';
                        if (route.name === 'MyAds') iconName = 'bookmark-outline';
                        if (route.name === 'Profile') iconName = 'person-outline';
                        return <Ionicons name={iconName} size={24} color={color} />;
                    },
                    tabBarLabel: ({ color }) => {
                        const labels = {
                            Home: 'Home',
                            Categories: 'Categories',
                            Chat: 'Chat',
                            MyAds: 'My ads',
                            Profile: 'Profile'
                        };
                        return <Text style={{ color, fontSize: 11, fontWeight: '600' }}>{labels[route.name]}</Text>;
                    },
                })}
            >
                <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
                <Tab.Screen name="Categories" component={CategoriesScreen} options={{ title: 'Categories' }} />

                {/* Placeholder for center button */}
                <Tab.Screen
                    name="SellPlaceholder"
                    component={EmptyComponent}
                    options={{
                        tabBarButton: () => (
                            <TouchableOpacity
                                style={{
                                    top: -20,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    width: 70,
                                }}
                                onPress={() => {
                                    navigation.navigate('ItemDetails');
                                }}
                            >
                                <View
                                    style={{
                                        width: 60,
                                        height: 60,
                                        borderRadius: 30,
                                        backgroundColor: '#06b8bb',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Ionicons name="add" size={32} color="#fff" />
                                </View>
                            </TouchableOpacity>
                        ),
                    }}
                />

                <Tab.Screen name="MyAds" component={MyAdvertisementScreen} options={{ title: 'My ads' }} />
                <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
            </Tab.Navigator>

            {/* Conditional Sell Screen - hidden from tabs but accessible via navigation */}
            {user && user.role === 'seller' && (
                <Tab.Screen
                    name="Sell"
                    component={SellerDashboard}
                    options={{
                        tabBarButton: () => null, // Hide from tab bar
                        tabBarVisible: false,
                    }}
                />
            )}
        </View>
    );
}

// Empty component for placeholder
const EmptyComponent = () => null;

function AdminDrawer() {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Drawer.Screen name="AdminDashboard" component={AdminDashboard} options={{ title: 'Dashboard', drawerIcon: ({ color, size }) => (<Ionicons name="speedometer-outline" size={size} color={color} />) }} />
            <Drawer.Screen name="ManageCategories" component={ManageCategories} options={{ title: 'Manage Categories', drawerIcon: ({ color, size }) => (<Ionicons name="layers-outline" size={size} color={color} />) }} />
            <Drawer.Screen name="ManageSubCategories" component={ManageSubCategories} options={{ title: 'Manage Sub-Categories', drawerIcon: ({ color, size }) => (<Ionicons name="list-outline" size={size} color={color} />) }} />
            <Drawer.Screen name="ManageProducts" component={ManageProducts} options={{ title: 'Manage Products', drawerIcon: ({ color, size }) => (<Ionicons name="cube-outline" size={size} color={color} />) }} />
            <Drawer.Screen name="AddProduct" component={AdminAddEditProduct} options={{ title: 'Add Product', drawerIcon: ({ color, size }) => (<Ionicons name="add-circle-outline" size={size} color={color} />) }} />
            <Drawer.Screen name="PendingOrders" component={PendingOrders} options={{ title: 'Pending Orders', drawerIcon: ({ color, size }) => (<Ionicons name="time-outline" size={size} color={color} />) }} />
            <Drawer.Screen name="Users" component={Users} options={{ title: 'Users', drawerIcon: ({ color, size }) => (<Ionicons name="people-outline" size={size} color={color} />) }} />
        </Drawer.Navigator>
    );
}

export default function Navigation() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Splash" component={SplashScreen} />
                <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Location" component={LocationScreen} />
                <Stack.Screen name="Main" component={MainTabs} />
                <Stack.Screen name="SubCategory" component={SubCategoryScreen} />
                <Stack.Screen name="Category" component={CategoriesScreen} />
                <Stack.Screen name="ProductList" component={ProductListScreen} />
                <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
                <Stack.Screen name="ChatDetail" component={ChatDetailScreen} />
                <Stack.Screen name="Chat" component={ChatScreen} />
                <Stack.Screen name="Search" component={SearchScreen} />
                <Stack.Screen name="FeaturedAds" component={FeaturedAdsScreen} />
                <Stack.Screen name="Subscription" component={SubscriptionScreen} />
                <Stack.Screen name="TransactionHistory" component={TransactionHistoryScreen} />
                <Stack.Screen name="MyReviews" component={MyReviewsScreen} />
                <Stack.Screen name="LanguageSettings" component={LanguageSettingsScreen} />
                <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />
                <Stack.Screen name="NotificationSettings" component={NotificationSettingsScreen} />
                <Stack.Screen name="Blogs" component={BlogsScreen} />
                <Stack.Screen name="EmailAuth" component={EmailAuthScreen} />
                <Stack.Screen name="CreateListing" component={CreateListingScreen} />
                <Stack.Screen name="SellerDashboard" component={SellerDashboard} />
                <Stack.Screen name="Offers" component={OffersScreen} />
                <Stack.Screen name="Orders" component={OrdersScreen} />
                <Stack.Screen name="KYCUpload" component={KYCUploadScreen} />
                <Stack.Screen name="AdminSellers" component={AdminSellersScreen} />
                <Stack.Screen name="MyAds" component={MyAdvertisementScreen} />
                <Stack.Screen name="ItemDetails" component={ItemDetailsScreen} />

                {/* Admin screens */}
                <Stack.Screen name="AdminLogin" component={AdminLogin} />
                <Stack.Screen name="AdminDrawer" component={AdminDrawer} />
                <Stack.Screen name="AdminProductList" component={AdminProductList} />
                <Stack.Screen name="AdminAddProduct" component={AdminAddProduct} />
                <Stack.Screen name="AdminAddEditProduct" component={AdminAddEditProduct} />
                <Stack.Screen name="AdminProductDetails" component={AdminProductDetails} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
