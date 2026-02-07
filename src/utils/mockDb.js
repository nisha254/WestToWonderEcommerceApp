import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';

const USERS_KEY = '@ansl_users_v1';
const LISTINGS_KEY = '@ansl_listings_v1';
const OFFERS_KEY = '@ansl_offers_v1';
const ORDERS_KEY = '@ansl_orders_v1';
const MESSAGES_KEY = '@ansl_messages_v1';
const KYC_KEY = '@ansl_kyc_v1';

async function read(key) {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
}

async function write(key, data) {
    await AsyncStorage.setItem(key, JSON.stringify(data));
}

export async function seedIfEmpty() {
    const users = await read(USERS_KEY);
    if (users.length === 0) {
        const seedUsers = [
            { id: 'admin', email: 'admin@ansl.local', password: 'admin123', role: 'admin', name: 'Admin' },
            { id: 'seller1', email: 'seller@eclassify.com', password: 'seller123', role: 'seller', name: 'John Seller' },
            { id: 'buyer1', email: 'buyer@eclassify.com', password: 'buyer123', role: 'buyer', name: 'Sana Buyer' },
        ];
        await write(USERS_KEY, seedUsers);
    }
    const listings = await read(LISTINGS_KEY);
    if (listings.length === 0) {
        const seedListings = [
            { id: uuidv4(), title: 'iPhone 14 Pro', price: 1099, category: 'Mobile', description: 'Near new, 256GB', images: ['https://picsum.photos/seed/phone/600/400'], location: 'Bhuj, India', sellerId: 'seller1', featured: true },
            { id: uuidv4(), title: 'Mountain Bike', price: 450, category: 'Sports', description: 'Used 1 month', images: ['https://picsum.photos/seed/bike/600/400'], location: 'Bhuj, India', sellerId: 'seller1', featured: false },
        ];
        await write(LISTINGS_KEY, seedListings);
    }
}

// Users
export async function createUser({ email, password, role = 'buyer', name = '' }) {
    const users = await read(USERS_KEY);
    if (users.find(u => u.email === email)) throw new Error('Email already exists');
    const user = { id: uuidv4(), email, password, role, name };
    users.push(user);
    await write(USERS_KEY, users);
    return user;
}

export async function findUserByEmail(email) {
    const users = await read(USERS_KEY);
    return users.find(u => u.email === email);
}

export async function validateUser(email, password) {
    const user = await findUserByEmail(email);
    if (!user) return null;
    return user.password === password ? user : null;
}

export async function updateUser(userId, payload) {
    const users = await read(USERS_KEY);
    const idx = users.findIndex(u => u.id === userId);
    if (idx === -1) throw new Error('User not found');
    users[idx] = { ...users[idx], ...payload };
    await write(USERS_KEY, users);
    return users[idx];
}

// Listings
export async function createListing({ title, price, category, description, images = [], location = '', sellerId, featured = false }) {
    const listings = await read(LISTINGS_KEY);
    const listing = { id: uuidv4(), title, price, category, description, images, location, sellerId, featured, createdAt: new Date().toISOString() };
    listings.unshift(listing);
    await write(LISTINGS_KEY, listings);
    return listing;
}

export async function updateListing(id, payload) {
    const listings = await read(LISTINGS_KEY);
    const idx = listings.findIndex(l => l.id === id);
    if (idx === -1) throw new Error('Listing not found');
    listings[idx] = { ...listings[idx], ...payload };
    await write(LISTINGS_KEY, listings);
    return listings[idx];
}

export async function deleteListing(id) {
    let listings = await read(LISTINGS_KEY);
    listings = listings.filter(l => l.id !== id);
    await write(LISTINGS_KEY, listings);
    return true;
}

export async function getListings() {
    return await read(LISTINGS_KEY);
}

export async function getListingById(id) {
    const listings = await read(LISTINGS_KEY);
    return listings.find(l => l.id === id);
}

export async function getListingsBySeller(sellerId) {
    const listings = await read(LISTINGS_KEY);
    return listings.filter(l => l.sellerId === sellerId);
}

// Offers & Messages
export async function createOffer({ listingId, fromUserId, amount, message }) {
    const offers = await read(OFFERS_KEY);
    const offer = { id: uuidv4(), listingId, fromUserId, amount, message, status: 'pending', createdAt: new Date().toISOString() };
    offers.unshift(offer);
    await write(OFFERS_KEY, offers);

    // create a notification message for the seller linking to the offer
    const listing = await getListingById(listingId);
    if (listing) {
        await createMessage({
            toUserId: listing.sellerId,
            fromUserId,
            body: `New offer of $${amount} for \"${listing.title}\"`,
            meta: { type: 'offer', offerId: offer.id, listingId },
        });
    }

    return offer;
}

export async function getOffersForListing(listingId) {
    const offers = await read(OFFERS_KEY);
    return offers.filter(o => o.listingId === listingId);
}

export async function getOffersForUser(userId) {
    const offers = await read(OFFERS_KEY);
    // offers made by user or offers for user's listings
    const userListings = (await getListingsBySeller(userId)).map(l => l.id);
    return offers.filter(o => o.fromUserId === userId || userListings.includes(o.listingId));
}

export async function updateOffer(id, payload) {
    const offers = await read(OFFERS_KEY);
    const idx = offers.findIndex(o => o.id === id);
    if (idx === -1) throw new Error('Offer not found');
    offers[idx] = { ...offers[idx], ...payload };
    await write(OFFERS_KEY, offers);
    return offers[idx];
}

// Messages
export async function createMessage({ toUserId, fromUserId, body, meta = {} }) {
    const messages = await read(MESSAGES_KEY);
    const msg = { id: uuidv4(), toUserId, fromUserId, body, meta, read: false, createdAt: new Date().toISOString() };
    messages.unshift(msg);
    await write(MESSAGES_KEY, messages);
    return msg;
}

export async function getMessagesForUser(userId) {
    const messages = await read(MESSAGES_KEY);
    return messages.filter(m => m.toUserId === userId || m.fromUserId === userId);
}

// KYC
export async function submitKYC({ sellerId, docs = [] }) {
    const kycs = await read(KYC_KEY);
    const kyc = { id: uuidv4(), sellerId, docs, status: 'pending', createdAt: new Date().toISOString() };
    kycs.unshift(kyc);
    await write(KYC_KEY, kycs);
    return kyc;
}

export async function getPendingKYC() {
    const kycs = await read(KYC_KEY);
    return kycs.filter(k => k.status === 'pending');
}

export async function approveKYC(id) {
    const kycs = await read(KYC_KEY);
    const idx = kycs.findIndex(k => k.id === id);
    if (idx === -1) throw new Error('KYC not found');
    kycs[idx] = { ...kycs[idx], status: 'approved', reviewedAt: new Date().toISOString() };
    await write(KYC_KEY, kycs);

    // mark seller as verified
    await updateUser(kycs[idx].sellerId, { verified: true });
    return kycs[idx];
}

export async function getKYCForSeller(sellerId) {
    const kycs = await read(KYC_KEY);
    return kycs.filter(k => k.sellerId === sellerId);
}

// Orders
export async function createOrder({ listingId, buyerId, sellerId, amount }) {
    const orders = await read(ORDERS_KEY);
    const order = { id: uuidv4(), listingId, buyerId, sellerId, amount, status: 'pending', createdAt: new Date().toISOString() };
    orders.unshift(order);
    await write(ORDERS_KEY, orders);
    return order;
}

export async function getOrdersForUser(userId) {
    const orders = await read(ORDERS_KEY);
    return orders.filter(o => o.buyerId === userId || o.sellerId === userId);
}

export async function updateOrder(id, payload) {
    const orders = await read(ORDERS_KEY);
    const idx = orders.findIndex(o => o.id === id);
    if (idx === -1) throw new Error('Order not found');
    orders[idx] = { ...orders[idx], ...payload };
    await write(ORDERS_KEY, orders);
    return orders[idx];
}

// Admin helpers
export async function getAllSellers() {
    const users = await read(USERS_KEY);
    return users.filter(u => u.role === 'seller');
}

export async function suspendSeller(sellerId) {
    const users = await read(USERS_KEY);
    const idx = users.findIndex(u => u.id === sellerId);
    if (idx === -1) throw new Error('Seller not found');
    users[idx].suspended = true;
    await write(USERS_KEY, users);
    return users[idx];
}

export default {
    seedIfEmpty,
    createUser,
    validateUser,
    updateUser,
    findUserByEmail,
    createListing,
    updateListing,
    deleteListing,
    getListings,
    getListingById,
    getListingsBySeller,
    createOffer,
    getOffersForListing,
    getOffersForUser,
    updateOffer,
    createMessage,
    getMessagesForUser,
    submitKYC,
    getPendingKYC,
    approveKYC,
    getKYCForSeller,
    createOrder,
    getOrdersForUser,
    updateOrder,
    getAllSellers,
    suspendSeller,
};
