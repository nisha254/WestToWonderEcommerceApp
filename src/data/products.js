const products = [
    // Electronics - Headphones
    {
        id: 'p1',
        category: 'electronics',
        subcategory: 'Headphones',
        title: 'Beats solo 3 wireless headphones',
        price: '100',
        location: 'Bhuj, Gujarat, India',
        description: 'Wireless headphones with great sound quality and 40 hours battery life.',
        images: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=600&fit=crop'
        ],
        specs: { Brand: 'Beats', Type: 'Wireless', Driver: '40mm', Condition: 'Good' },
        seller: { name: 'John Doe', phone: '+1 555 1234' },
        featured: true
    },
    {
        id: 'p11',
        category: 'electronics',
        subcategory: 'Headphones',
        title: 'Sony WH-1000XM5 Noise Cancelling Headphones',
        price: '349',
        location: 'Bhuj, Gujarat',
        description: 'Premium noise cancelling headphones with 30-hour battery.',
        images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&h=600&fit=crop'],
        specs: { Brand: 'Sony', Type: 'Wireless', ANC: 'Yes', Condition: 'New' },
        seller: { name: 'Electronics Hub', phone: '+1 555 9099' },
        featured: true
    },
    {
        id: 'p3',
        category: 'electronics',
        subcategory: 'Headphones',
        title: 'Aeolus Audiophile Headphones 7MF',
        price: '12999',
        location: 'Bhuj, Gujarat',
        description: 'Premium audiophile headphones for professionals with balanced audio.',
        images: ['https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800&h=600&fit=crop'],
        specs: { Brand: 'Aeolus', Type: 'Wired', Impedance: '32 Ohm', Condition: 'Excellent' },
        seller: { name: 'Audio Store', phone: '+1 555 0000' }
    },

    // Electronics - Speakers
    {
        id: 'p2',
        category: 'electronics',
        subcategory: 'Speaker',
        title: 'Amazon Echo Pop Smart Speaker',
        price: '15',
        location: 'Bhuj, Gujarat',
        description: 'Smart speaker with voice control and Alexa integration.',
        images: [
            'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=800&h=600&fit=crop'
        ],
        specs: { Brand: 'Amazon', Control: 'Voice', Power: '5W', Condition: 'Excellent' },
        seller: { name: 'Alice Smith', phone: '+1 555 6789' }
    },
    {
        id: 'p16',
        category: 'electronics',
        subcategory: 'Speaker',
        title: 'JBL PartyBox 310 Portable Speaker',
        price: '299',
        location: 'Bhuj, Gujarat',
        description: 'High-powered portable speaker with light show effects.',
        images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop'],
        specs: { Brand: 'JBL', Power: '240W', Waterproof: 'IP54', Condition: 'New' },
        seller: { name: 'Sound Systems', phone: '+1 555 1111' }
    },

    // Electronics - Chargers & Cables
    {
        id: 'p5',
        category: 'electronics',
        subcategory: 'Charger',
        title: 'Fast Charging 65W USB-C Power Adapter',
        price: '35',
        location: 'Bhuj, Gujarat',
        description: 'Universal fast charger compatible with all devices.',
        images: ['https://images.unsplash.com/photo-1591290619762-c588f04e8d2f?w=800&h=600&fit=crop'],
        specs: { Brand: 'TechPower', Watts: '65W', Ports: 'USB-C', Condition: 'New' },
        seller: { name: 'Tech Store', phone: '+1 555 3333' }
    },
    {
        id: 'p17',
        category: 'electronics',
        subcategory: 'Cable',
        title: 'Premium Lightning Cable 2M (MFi Certified)',
        price: '15',
        location: 'Bhuj, Gujarat',
        description: 'Durable Lightning cable for iPhones with fast charging.',
        images: ['https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800&h=600&fit=crop'],
        specs: { Brand: 'Apple', Type: 'Lightning', Length: '2M', Condition: 'New' },
        seller: { name: 'Apple Accessories', phone: '+1 555 2222' }
    },

    // Home Appliances
    {
        id: 'p4',
        category: 'home-appliances',
        subcategory: 'Washing Machine',
        title: 'LG Front Load Smart Washing Machine 8kg',
        price: '499',
        location: 'Bhuj, Gujarat',
        description: 'Energy efficient smart washer with AI technology.',
        images: ['https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800&h=600&fit=crop'],
        specs: { Brand: 'LG', Capacity: '8kg', Smart: 'Yes', Condition: 'New' },
        seller: { name: 'Home Appliances', phone: '+1 555 2222' },
        featured: true
    },
    {
        id: 'p18',
        category: 'home-appliances',
        subcategory: 'Fridge',
        title: 'Samsung French Door Refrigerator 28 cu ft',
        price: '1299',
        location: 'Bhuj, Gujarat',
        description: 'Large capacity fridge with ice and water dispenser.',
        images: ['https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&h=600&fit=crop'],
        specs: { Brand: 'Samsung', Capacity: '28 cu ft', Smart: 'Yes', Condition: 'New' },
        seller: { name: 'ApplianceWorld', phone: '+1 555 3344' }
    },
    {
        id: 'p19',
        category: 'home-appliances',
        subcategory: 'Oven',
        title: 'Philips Air Fryer Oven 10L Digital',
        price: '129',
        location: 'Bhuj, Gujarat',
        description: 'Digital air fryer with multiple preset functions.',
        images: ['https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&h=600&fit=crop'],
        specs: { Brand: 'Philips', Capacity: '10L', Power: '1500W', Condition: 'New' },
        seller: { name: 'Kitchen Pro', phone: '+1 555 4455' }
    },
    {
        id: 'p20',
        category: 'home-appliances',
        subcategory: 'Fan',
        title: 'Dyson AM09 Hot + Cool Fan Heater',
        price: '399',
        location: 'Bhuj, Gujarat',
        description: 'Bladeless fan with heating function for year-round comfort.',
        images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop'],
        specs: { Brand: 'Dyson', Type: 'Bladeless', Heating: 'Yes', Condition: 'New' },
        seller: { name: 'Climate Control', phone: '+1 555 5566' }
    },
    {
        id: 'ha1',
        category: 'home-appliances',
        subcategory: 'RO',
        title: 'Kent Grand Plus RO + UV + UF Water Purifier',
        price: '289',
        location: 'Bhuj, Gujarat',
        description: 'Advanced RO water purifier with TDS control and UV protection.',
        images: ['https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&h=600&fit=crop'],
        specs: { Brand: 'Kent', Capacity: '8L', Purification: 'RO+UV+UF', Condition: 'New' },
        seller: { name: 'Pure Water Store', phone: '+1 555 1212' }
    },
    {
        id: 'ha2',
        category: 'home-appliances',
        subcategory: 'Induction',
        title: 'Prestige PIC 20.0 Induction Cooktop',
        price: '79',
        location: 'Bhuj, Gujarat',
        description: 'Energy efficient induction cooktop with push button controls.',
        images: ['https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=800&h=600&fit=crop'],
        specs: { Brand: 'Prestige', Power: '1200W', Presets: 'Indian Menu', Condition: 'New' },
        seller: { name: 'Kitchen World', phone: '+1 555 2323' }
    },
    {
        id: 'ha3',
        category: 'home-appliances',
        subcategory: 'Press',
        title: 'Philips Steam Iron GC1905 1440-Watt',
        price: '39',
        location: 'Bhuj, Gujarat',
        description: 'Powerful steam iron with non-stick soleplate.',
        images: ['https://images.unsplash.com/photo-1563713927944-1b2b29736afc?w=800&h=600&fit=crop'],
        specs: { Brand: 'Philips', Power: '1440W', Steam: 'Yes', Condition: 'New' },
        seller: { name: 'Home Essentials', phone: '+1 555 3434' }
    },
    {
        id: 'ha4',
        category: 'home-appliances',
        subcategory: 'Gas',
        title: 'Butterfly Smart Glass Top Gas Stove (3 Burner)',
        price: '119',
        location: 'Bhuj, Gujarat',
        description: 'Elegant glass top gas stove with brass burners.',
        images: ['https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=800&h=600&fit=crop'],
        specs: { Brand: 'Butterfly', Burners: '3', Material: 'Glass Top', Condition: 'New' },
        seller: { name: 'Kitchen Appliances', phone: '+1 555 4545' }
    },
    {
        id: 'ha5',
        category: 'home-appliances',
        subcategory: 'Chimney',
        title: 'Elica Auto Clean Wall Mounted Chimney',
        price: '249',
        location: 'Bhuj, Gujarat',
        description: 'Auto clean kitchen chimney with powerful suction.',
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop'],
        specs: { Brand: 'Elica', Suction: '1200 m³/hr', Control: 'Touch', Condition: 'New' },
        seller: { name: 'Modular Kitchen', phone: '+1 555 5656' }
    },
    {
        id: 'ha6',
        category: 'home-appliances',
        subcategory: 'Mixi',
        title: 'Bajaj Rex 500W Mixer Grinder (3 Jars)',
        price: '59',
        location: 'Bhuj, Gujarat',
        description: 'Durable mixer grinder with stainless steel jars.',
        images: ['https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&h=600&fit=crop'],
        specs: { Brand: 'Bajaj', Power: '500W', Jars: '3', Condition: 'New' },
        seller: { name: 'Appliance Hub', phone: '+1 555 6767' }
    },
    {
        id: 'ha7',
        category: 'home-appliances',
        subcategory: 'Toaster',
        title: 'Morphy Richards 2-Slice Pop-Up Toaster',
        price: '49',
        location: 'Bhuj, Gujarat',
        description: 'Compact toaster with adjustable browning control.',
        images: ['https://images.unsplash.com/photo-1604321936806-90fda5f8f03e?w=800&h=600&fit=crop'],
        specs: { Brand: 'Morphy Richards', Slots: '2', Control: 'Variable', Condition: 'New' },
        seller: { name: 'Breakfast Store', phone: '+1 555 7878' }
    },
    {
        id: 'ha8',
        category: 'home-appliances',
        subcategory: 'AC',
        title: 'Daikin 1.5 Ton 5 Star Inverter Split AC',
        price: '699',
        location: 'Bhuj, Gujarat',
        description: 'Energy efficient inverter AC with fast cooling.',
        images: ['https://images.unsplash.com/photo-1631545806609-1e2c2e32c0f6?w=800&h=600&fit=crop'],
        specs: { Brand: 'Daikin', Capacity: '1.5 Ton', Rating: '5 Star', Condition: 'New' },
        seller: { name: 'Cooling Solutions', phone: '+1 555 8989' }
    },
    {
        id: 'ha9',
        category: 'home-appliances',
        subcategory: 'Gyser',
        title: 'Havells 15L Storage Water Geyser',
        price: '179',
        location: 'Bhuj, Gujarat',
        description: 'High efficiency storage geyser with rust-proof tank.',
        images: ['https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=800&h=600&fit=crop'],
        specs: { Brand: 'Havells', Capacity: '15L', Heating: 'Fast', Condition: 'New' },
        seller: { name: 'Bathroom Solutions', phone: '+1 555 9090' }
    },

    // Furniture
    {
        id: 'p6',
        category: 'furniture',
        subcategory: 'Sofa',
        title: 'Modern Leather Sofa Set - 3 Seater',
        price: '850',
        location: 'Bhuj, Gujarat',
        description: 'Premium leather sofa with comfortable seating.',
        images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop'],
        specs: { Material: 'Genuine Leather', Color: 'Black', Seats: '3', Condition: 'Excellent' },
        seller: { name: 'Home Furniture', phone: '+1 555 4444' }
    },
    {
        id: 'p13',
        category: 'furniture',
        subcategory: 'Sofa',
        title: 'Luxury Modular Sofa Set - U Shaped',
        price: '1299',
        location: 'Bhuj, Gujarat',
        description: 'Modern modular sofa with premium fabric and storage.',
        images: ['https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=600&fit=crop'],
        specs: { Material: 'Fabric', Color: 'Grey', Modular: 'Yes', Condition: 'New' },
        seller: { name: 'Luxury Homes', phone: '+1 555 5555' }
    },
    {
        id: 'p21',
        category: 'furniture',
        subcategory: 'Bed',
        title: 'King Size Platform Bed with Storage',
        price: '599',
        location: 'Bhuj, Gujarat',
        description: 'Wooden platform bed with under-bed storage drawers.',
        images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop'],
        specs: { Material: 'Solid Wood', Size: 'King', Storage: 'Yes', Condition: 'New' },
        seller: { name: 'Bedroom Furniture', phone: '+1 555 6677' }
    },
    {
        id: 'p22',
        category: 'furniture',
        subcategory: 'Table',
        title: 'Modern Glass Dining Table with 6 Chairs',
        price: '749',
        location: 'Bhuj, Gujarat',
        description: 'Elegant glass top dining table with leather chairs.',
        images: ['https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&h=600&fit=crop'],
        specs: { Material: 'Glass & Stainless Steel', Seats: '6', Color: 'Black', Condition: 'New' },
        seller: { name: 'Dining Collections', phone: '+1 555 7788' }
    },
    {
        id: 'p23',
        category: 'furniture',
        subcategory: 'Chair',
        title: 'Ergonomic Office Chair with Lumbar Support',
        price: '199',
        location: 'Bhuj, Gujarat',
        description: 'Comfortable office chair with adjustable features.',
        images: ['https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&h=600&fit=crop'],
        specs: { Material: 'Mesh & Plastic', Adjustment: '5-Point', Color: 'Black', Condition: 'New' },
        seller: { name: 'Office Furniture', phone: '+1 555 8899' }
    },

    // Cars & Vehicles
    {
        id: 'p7',
        category: 'cars',
        subcategory: 'Car',
        title: 'Lamborghini Huracan Red Sports Car',
        price: '370000',
        location: 'Bhuj, Gujarat',
        description: 'Luxury sports car with exceptional performance.',
        images: ['https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop'],
        specs: { Brand: 'Lamborghini', Model: 'Huracan', Year: '2023', Condition: 'Excellent' },
        seller: { name: 'Luxury Cars Inc', phone: '+1 555 5555' }
    },
    {
        id: 'p8',
        category: 'cars',
        subcategory: 'Car',
        title: 'BMW 3 Series Gran Limousine',
        price: '65999',
        location: 'Bhuj, Gujarat',
        description: 'Luxury sedan with all modern features.',
        images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop'],
        specs: { Brand: 'BMW', Model: '3 Series', Year: '2022', Condition: 'Good' },
        seller: { name: 'Auto Dealer', phone: '+1 555 6666' }
    },
    {
        id: 'p12',
        category: 'cars',
        subcategory: 'Car',
        title: 'Tesla Model 3 - Long Range',
        price: '35999',
        location: 'Bhuj, Gujarat',
        description: 'Electric sedan with autopilot features.',
        images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop'],
        specs: { Brand: 'Tesla', Model: '3', Range: '358 miles', Condition: 'Excellent' },
        seller: { name: 'Tesla Dealer', phone: '+1 555 7777' },
        featured: true
    },
    {
        id: 'p24',
        category: 'cars',
        subcategory: 'Bike',
        title: 'Honda CB500F Motorcycle',
        price: '5999',
        location: 'Bhuj, Gujarat',
        description: 'Sports motorcycle with excellent handling.',
        images: ['https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=800&h=600&fit=crop'],
        specs: { Brand: 'Honda', Engine: '471cc', Power: '47.2 HP', Condition: 'Good' },
        seller: { name: 'Motorcycle Hub', phone: '+1 555 8888' }
    },
    {
        id: 'p25',
        category: 'cars',
        subcategory: 'Scooter',
        title: 'Vespa Primavera 150CC Scooter',
        price: '2499',
        location: 'Bhuj, Gujarat',
        description: 'Classic retro scooter with modern features.',
        images: ['https://images.unsplash.com/photo-1598808503491-9e7e9b5b7f44?w=800&h=600&fit=crop'],
        specs: { Brand: 'Vespa', Displacement: '150cc', Color: 'White', Condition: 'New' },
        seller: { name: 'Scooter World', phone: '+1 555 9999' }
    },
    {
        id: 'p26',
        category: 'cars',
        subcategory: 'Accessories',
        title: 'Car Phone Mount with Dashboard Holder',
        price: '19',
        location: 'Bhuj, Gujarat',
        description: 'Universal car phone mount with strong suction cup.',
        images: ['https://images.unsplash.com/photo-1571781418606-70265b9cce90?w=800&h=600&fit=crop'],
        specs: { Type: 'Dashboard Mount', Material: 'ABS & Silicone', Rotation: '360°', Condition: 'New' },
        seller: { name: 'Car Accessories', phone: '+1 555 1010' }
    },

    // Clothing & Accessories
    {
        id: 'p9',
        category: 'clothing',
        subcategory: 'Shirt',
        title: 'Premium Cotton T-Shirt - Pack of 3',
        price: '25',
        location: 'Bhuj, Gujarat',
        description: 'High quality cotton t-shirts with comfortable fit.',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop'],
        specs: { Material: 'Cotton', Size: 'M-L-XL', Fabric: '180 GSM', Condition: 'New' },
        seller: { name: 'Clothing Store', phone: '+1 555 7777' }
    },
    {
        id: 'p27',
        category: 'clothing',
        subcategory: 'Dress',
        title: 'Elegant Evening Gown - Red',
        price: '89',
        location: 'Bhuj, Gujarat',
        description: 'Beautiful formal evening dress for special occasions.',
        images: ['https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&h=600&fit=crop'],
        specs: { Material: 'Satin', Size: 'XS-XXL', Color: 'Red', Condition: 'New' },
        seller: { name: 'Fashion Store', phone: '+1 555 1111' }
    },
    {
        id: 'p28',
        category: 'clothing',
        subcategory: 'Shoes',
        title: 'Running Shoes - Nike Air Max 90',
        price: '120',
        location: 'Bhuj, Gujarat',
        description: 'Comfortable running shoes with cushioned sole.',
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop'],
        specs: { Brand: 'Nike', Size: '6-12 US', Type: 'Running', Condition: 'New' },
        seller: { name: 'Sports Store', phone: '+1 555 2222' },
        featured: true
    },
    {
        id: 'p29',
        category: 'clothing',
        subcategory: 'Bag',
        title: 'Leather Backpack for Travel',
        price: '79',
        location: 'Bhuj, Gujarat',
        description: 'Spacious leather backpack perfect for travel.',
        images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop'],
        specs: { Material: 'Genuine Leather', Capacity: '30L', Color: 'Brown', Condition: 'New' },
        seller: { name: 'Travel Gear', phone: '+1 555 3333' }
    },

    // Mobile Phones & Tablets
    {
        id: 'p10',
        category: 'mobile',
        subcategory: 'iPhone',
        title: 'iPhone 14 Pro Max 256GB',
        price: '1099',
        location: 'Bhuj, Gujarat',
        description: 'Latest iPhone with advanced camera system.',
        images: ['https://images.unsplash.com/photo-1678652197950-1c6868c65674?w=800&h=600&fit=crop'],
        specs: { Brand: 'Apple', Storage: '256GB', Display: '6.7 inch', Condition: 'New' },
        seller: { name: 'Apple Store', phone: '+1 555 8888' },
        featured: true
    },
    {
        id: 'p15',
        category: 'mobile',
        subcategory: 'Android',
        title: 'Samsung Galaxy S23 Ultra 256GB',
        price: '999',
        location: 'Bhuj, Gujarat',
        description: 'Flagship Android phone with ultra-bright display.',
        images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&h=600&fit=crop'],
        specs: { Brand: 'Samsung', Storage: '256GB', RAM: '12GB', Condition: 'New' },
        seller: { name: 'Mobile Hub', phone: '+1 555 9999' },
        featured: true
    },
    {
        id: 'p30',
        category: 'mobile',
        subcategory: 'iPad',
        title: 'iPad Pro 12.9 inch with M2 Chip',
        price: '1099',
        location: 'Bhuj, Gujarat',
        description: 'Professional tablet with Apple M2 processor.',
        images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=600&fit=crop'],
        specs: { Brand: 'Apple', Screen: '12.9 inch', Chip: 'M2', Condition: 'New' },
        seller: { name: 'Apple Store', phone: '+1 555 8888' }
    },
    {
        id: 'p31',
        category: 'mobile',
        subcategory: 'Tablet',
        title: 'Samsung Galaxy Tab S8 Ultra 128GB',
        price: '849',
        location: 'Bhuj, Gujarat',
        description: 'Large tablet for entertainment and productivity.',
        images: ['https://images.unsplash.com/photo-1585790050230-5dd28404f12e?w=800&h=600&fit=crop'],
        specs: { Brand: 'Samsung', Screen: '14.6 inch', Storage: '128GB', Condition: 'New' },
        seller: { name: 'Electronics Store', phone: '+1 555 1010' }
    },

    // Cameras & Imaging
    {
        id: 'p32',
        category: 'cameras',
        subcategory: 'DSLR',
        title: 'Canon EOS 5D Mark IV Full Frame DSLR',
        price: '2299',
        location: 'Bhuj, Gujarat',
        description: 'Professional DSLR camera with 30.4 MP sensor.',
        images: ['https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&h=600&fit=crop'],
        specs: { Brand: 'Canon', Megapixels: '30.4 MP', Sensor: 'Full Frame', Condition: 'Excellent' },
        seller: { name: 'Camera Shop', phone: '+1 555 1111' }
    },
    {
        id: 'p33',
        category: 'cameras',
        subcategory: 'Mirrorless',
        title: 'Sony A7R V Mirrorless Camera',
        price: '3198',
        location: 'Bhuj, Gujarat',
        description: 'High resolution mirrorless camera with 61 MP.',
        images: ['https://images.unsplash.com/photo-1606980707965-6c0e7a6d7e1f?w=800&h=600&fit=crop'],
        specs: { Brand: 'Sony', Megapixels: '61 MP', Sensor: 'Full Frame', Condition: 'New' },
        seller: { name: 'Pro Camera Store', phone: '+1 555 2222' }
    },
    {
        id: 'p34',
        category: 'cameras',
        subcategory: 'Lenses',
        title: 'Canon EF 50mm f/1.8 STM Lens',
        price: '125',
        location: 'Bhuj, Gujarat',
        description: 'Prime lens perfect for portraits and low light.',
        images: ['https://images.unsplash.com/photo-1606800052052-c7d45d58f471?w=800&h=600&fit=crop'],
        specs: { Brand: 'Canon', Focal: '50mm', Aperture: 'f/1.8', Condition: 'New' },
        seller: { name: 'Lens Center', phone: '+1 555 3333' }
    },

    // Jewelry & Watches
    {
        id: 'p35',
        category: 'jewelry',
        subcategory: 'Watch',
        title: 'Rolex Submariner Automatic Watch',
        price: '9500',
        location: 'Bhuj, Gujarat',
        description: 'Luxury automatic watch with precision movement.',
        images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&h=600&fit=crop'],
        specs: { Brand: 'Rolex', Movement: 'Automatic', Water: '300m', Condition: 'Excellent' },
        seller: { name: 'Luxury Watches', phone: '+1 555 4444' }
    },
    {
        id: 'p36',
        category: 'jewelry',
        subcategory: 'Ring',
        title: 'Diamond Engagement Ring - 1 Carat',
        price: '3999',
        location: 'Bhuj, Gujarat',
        description: 'Beautiful diamond ring with 14K white gold band.',
        images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop'],
        specs: { Material: '14K Gold', Diamond: '1 Carat', Clarity: 'VS1', Condition: 'New' },
        seller: { name: 'Jewel Store', phone: '+1 555 5555' }
    },
    {
        id: 'p37',
        category: 'jewelry',
        subcategory: 'Necklace',
        title: 'Gold Pendant Necklace with Chain',
        price: '199',
        location: 'Bhuj, Gujarat',
        description: 'Elegant 18K gold necklace with pendant.',
        images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop'],
        specs: { Material: '18K Gold', Length: '18 inch', Style: 'Pendant', Condition: 'New' },
        seller: { name: 'Fine Jewelry', phone: '+1 555 6666' }
    },
    {
        id: 'p38',
        category: 'jewelry',
        subcategory: 'Bracelet',
        title: 'Tennis Bracelet Diamond',
        price: '2499',
        location: 'Bhuj, Gujarat',
        description: 'Stunning diamond tennis bracelet.',
        images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop'],
        specs: { Material: 'Platinum', Diamonds: 'Full', Length: '7.5 inch', Condition: 'New' },
        seller: { name: 'Premium Jewelry', phone: '+1 555 7777' }
    },

    // Gaming
    {
        id: 'p39',
        category: 'gaming',
        subcategory: 'PlayStation',
        title: 'PlayStation 5 Console with Controller',
        price: '499',
        location: 'Bhuj, Gujarat',
        description: 'Next generation gaming console with SSD.',
        images: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&h=600&fit=crop'],
        specs: { Brand: 'Sony', Storage: '825GB SSD', Controller: 'DualSense', Condition: 'New' },
        seller: { name: 'Gaming Store', phone: '+1 555 8888' }
    },
    {
        id: 'p40',
        category: 'gaming',
        subcategory: 'Xbox',
        title: 'Xbox Series X Console',
        price: '499',
        location: 'Bhuj, Gujarat',
        description: 'Microsoft Xbox console with 4K gaming.',
        images: ['https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800&h=600&fit=crop'],
        specs: { Brand: 'Microsoft', Power: '12 TFLOPS', Resolution: '4K', Condition: 'New' },
        seller: { name: 'Game Hub', phone: '+1 555 9999' }
    },
    {
        id: 'p41',
        category: 'gaming',
        subcategory: 'Switch',
        title: 'Nintendo Switch OLED Edition',
        price: '349',
        location: 'Bhuj, Gujarat',
        description: 'Handheld gaming console with OLED screen.',
        images: ['https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&h=600&fit=crop'],
        specs: { Brand: 'Nintendo', Display: '7 inch OLED', Version: 'OLED', Condition: 'New' },
        seller: { name: 'Game World', phone: '+1 555 1010' }
    },
    {
        id: 'p42',
        category: 'gaming',
        subcategory: 'Games',
        title: 'The Legend of Zelda: Tears of the Kingdom',
        price: '59.99',
        location: 'Bhuj, Gujarat',
        description: 'Latest Zelda game for Nintendo Switch.',
        images: ['https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop'],
        specs: { Platform: 'Switch', Rating: 'E10+', Publisher: 'Nintendo', Condition: 'New' },
        seller: { name: 'Game Store', phone: '+1 555 1111' }
    },

    // Musical Instruments
    {
        id: 'p43',
        category: 'musical',
        subcategory: 'Guitar',
        title: 'Fender Stratocaster Electric Guitar',
        price: '599',
        location: 'Bhuj, Gujarat',
        description: 'Classic electric guitar perfect for all styles.',
        images: ['https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&h=600&fit=crop'],
        specs: { Brand: 'Fender', Type: 'Electric', Strings: '6', Condition: 'New' },
        seller: { name: 'Music Store', phone: '+1 555 2222' }
    },
    {
        id: 'p44',
        category: 'musical',
        subcategory: 'Piano',
        title: 'Yamaha P-125 Portable Digital Piano',
        price: '399',
        location: 'Bhuj, Gujarat',
        description: 'Compact digital piano with 88 weighted keys.',
        images: ['https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&h=600&fit=crop'],
        specs: { Brand: 'Yamaha', Keys: '88', Voices: '38', Condition: 'New' },
        seller: { name: 'Musical Instruments', phone: '+1 555 3333' }
    },
    {
        id: 'p45',
        category: 'musical',
        subcategory: 'Drum',
        title: 'Ludwig Classic Maple 5-Piece Drum Kit',
        price: '899',
        location: 'Bhuj, Gujarat',
        description: 'Professional drum kit with premium maple shells.',
        images: ['https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&h=600&fit=crop'],
        specs: { Brand: 'Ludwig', Pieces: '5', Material: 'Maple', Condition: 'New' },
        seller: { name: 'Drum Center', phone: '+1 555 4444' }
    },
    {
        id: 'p46',
        category: 'musical',
        subcategory: 'Keyboard',
        title: 'Roland MX-1 Master Keyboard Controller',
        price: '799',
        location: 'Bhuj, Gujarat',
        description: 'Professional MIDI keyboard with 61 keys.',
        images: ['https://images.unsplash.com/photo-1563330232-57114bb0823c?w=800&h=600&fit=crop'],
        specs: { Brand: 'Roland', Keys: '61', Weighted: 'Yes', Condition: 'New' },
        seller: { name: 'Pro Audio', phone: '+1 555 5555' }
    },

    // Pets
    {
        id: 'p47',
        category: 'pet',
        subcategory: 'Dog',
        title: 'Golden Retriever Puppies - AKC Certified',
        price: '800',
        location: 'Bhuj, Gujarat',
        description: 'Healthy golden retriever puppies from champion bloodline.',
        images: ['https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800&h=600&fit=crop'],
        specs: { Breed: 'Golden Retriever', Age: '8 weeks', Vaccinated: 'Yes', Condition: 'Excellent' },
        seller: { name: 'Puppy Haven', phone: '+1 555 6666' }
    },
    {
        id: 'p48',
        category: 'pet',
        subcategory: 'Cat',
        title: 'Persian Cat Kittens',
        price: '300',
        location: 'Bhuj, Gujarat',
        description: 'Beautiful Persian kittens with long fluffy coats.',
        images: ['https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&h=600&fit=crop'],
        specs: { Breed: 'Persian', Age: '6 weeks', Color: 'White', Condition: 'Excellent' },
        seller: { name: 'Kitten Paradise', phone: '+1 555 7777' }
    },
    {
        id: 'p49',
        category: 'pet',
        subcategory: 'Food',
        title: 'Premium Dog Food - Organic 25lb Bag',
        price: '45',
        location: 'Bhuj, Gujarat',
        description: 'High quality organic dog food with natural ingredients.',
        images: ['https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=800&h=600&fit=crop'],
        specs: { Brand: 'PetNature', Weight: '25lb', Organic: 'Yes', Condition: 'New' },
        seller: { name: 'Pet Supplies', phone: '+1 555 8888' }
    },
    {
        id: 'p50',
        category: 'pet',
        subcategory: 'Toys',
        title: 'Interactive Pet Toy Bundle - 10 pieces',
        price: '29',
        location: 'Bhuj, Gujarat',
        description: 'Set of interactive toys to keep pets entertained.',
        images: ['https://images.unsplash.com/photo-1591768575893-e631e1d99587?w=800&h=600&fit=crop'],
        specs: { Count: '10', Safe: 'Yes', Material: 'Rubber & Plush', Condition: 'New' },
        seller: { name: 'Pet World', phone: '+1 555 9999' }
    },

    // Jobs (Featured Listings)
    {
        id: 'p51',
        category: 'jobs',
        subcategory: 'Full-time',
        title: 'Senior Software Engineer - Remote',
        price: 'Contact for salary',
        location: 'Remote, India',
        description: 'Looking for experienced software engineer with 5+ years in full stack development.',
        images: ['https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&h=600&fit=crop'],
        specs: { Experience: '5+ years', Type: 'Full-time', Remote: 'Yes', Condition: 'Active' },
        seller: { name: 'Tech Corp', phone: '+1 555 1010' }
    },
    {
        id: 'p52',
        category: 'jobs',
        subcategory: 'Part-time',
        title: 'Content Writer - Part Time',
        price: '15/hour',
        location: 'Bhuj, Gujarat',
        description: 'Seeking part-time content writers for blog and social media.',
        images: ['https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop'],
        specs: { Experience: '2+ years', Type: 'Part-time', Hours: 'Flexible', Condition: 'Active' },
        seller: { name: 'Digital Agency', phone: '+1 555 1111' }
    },
    {
        id: 'p53',
        category: 'jobs',
        subcategory: 'Freelance',
        title: 'UI/UX Designer - Freelance Projects',
        price: 'Negotiable',
        location: 'Remote',
        description: 'Freelance projects for talented UI/UX designers.',
        images: ['https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop'],
        specs: { Experience: '3+ years', Type: 'Freelance', Rate: 'Per project', Condition: 'Active' },
        seller: { name: 'Design Studio', phone: '+1 555 2222' }
    },
    {
        id: 'p54',
        category: 'jobs',
        subcategory: 'Internship',
        title: 'Data Science Internship - Summer 2024',
        price: 'Stipend: 20k/month',
        location: 'Bhuj, Gujarat',
        description: 'Summer internship opportunity for data science enthusiasts.',
        images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'],
        specs: { Duration: '3 months', Stipend: '20k/month', Field: 'Data Science', Condition: 'Active' },
        seller: { name: 'Analytics Co', phone: '+1 555 3333' }
    },
    {
        id: 'p101',
        category: 'Chemical and Reagents',
        subcategory: 'Lab Technician',
        title: 'Hydrochloric Acid (HCl) – Laboratory Grade',
        price: '₹850 / 500ml',
        location: 'Ahmedabad, Gujarat',
        description: 'High purity laboratory-grade Hydrochloric Acid suitable for chemical analysis and industrial use.',
        images: [
            'https://images.unsplash.com/photo-1581092919531-7c8f2f35f38b?w=800&h=600&fit=crop'
        ],
        specs: {
            Purity: '37%',
            Grade: 'Laboratory',
            Quantity: '500ml',
            Condition: 'New'
        },
        seller: {
            name: 'ChemLab Suppliers',
            phone: '+91 98765 43210'
        }
    },
    {
        id: 'p102',
        category: 'Chemical and Reagents',
        subcategory: 'Lab Technician',
        title: 'Sodium Hydroxide (NaOH) Pellets',
        price: '₹1,200 / 1kg',
        location: 'Mumbai, Maharashtra',
        description: 'Industrial and laboratory-grade Sodium Hydroxide pellets used in chemical manufacturing.',
        images: [
            'https://images.unsplash.com/photo-1606166325683-4aeb5f1f5a61?w=800&h=600&fit=crop'
        ],
        specs: {
            Purity: '98%',
            Form: 'Pellets',
            Quantity: '1kg',
            Condition: 'New'
        },
        seller: {
            name: 'Industrial Chemicals Pvt Ltd',
            phone: '+91 99887 66554'
        }
    },
    {
        id: 'p103',
        category: 'Chemical and Reagents',
        subcategory: 'Lab Technician',
        title: 'Ethanol (99.9%) – Analytical Reagent',
        price: '₹950 / 1L',
        location: 'Delhi',
        description: 'High purity Ethanol used in laboratories, pharmaceuticals, and research facilities.',
        images: [
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop'
        ],
        specs: {
            Purity: '99.9%',
            Grade: 'Analytical Reagent',
            Quantity: '1L',
            Condition: 'New'
        },
        seller: {
            name: 'BioChem Solutions',
            phone: '+91 91234 56789'
        }
    },


];

export default products;