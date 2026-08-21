const User = require('../models/User');
const Product = require('../models/Product');
const bcrypt = require('bcryptjs');

const sampleProducts = [
    {
        title: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with 2.4GHz connection and 6 buttons.',
        price: 24.99,
        imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
        stock: 50
    },
    {
        title: 'Mechanical Keyboard',
        description: 'RGB backlit mechanical keyboard with hot-swappable switches.',
        price: 89.99,
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
        stock: 25
    },
    {
        title: '27" 4K Monitor',
        description: 'Ultra HD 4K monitor with 99% sRGB color accuracy.',
        price: 349.99,
        imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
        stock: 10
    },
    {
        title: 'USB-C Hub',
        description: '7-in-1 USB-C hub with HDMI, SD card reader, and 3 USB 3.0 ports.',
        price: 39.99,
        imageUrl: 'https://images.unsplash.com/photo-1625723044792-44de0ccb4b6f?w=400',
        stock: 80
    },
    {
        title: 'Laptop Stand',
        description: 'Adjustable aluminum laptop stand for better ergonomics.',
        price: 29.99,
        imageUrl: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=400',
        stock: 60
    },
    {
        title: 'Noise Cancelling Headphones',
        description: 'Over-ear wireless headphones with active noise cancellation.',
        price: 199.99,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        stock: 15
    },
    {
        title: 'Smart Watch',
        description: 'Fitness smart watch with heart-rate monitor, GPS, and 7-day battery life.',
        price: 149.99,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        stock: 30
    },
    {
        title: 'Bluetooth Speaker',
        description: 'Portable waterproof Bluetooth speaker with 20-hour playtime.',
        price: 59.99,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        stock: 45
    },
    {
        title: '4K Action Camera',
        description: 'Waterproof 4K action camera with image stabilization.',
        price: 249.99,
        imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400',
        stock: 12
    },
    {
        title: 'Webcam 1080p',
        description: 'Full HD webcam with auto-focus and built-in dual microphones.',
        price: 49.99,
        imageUrl: 'https://images.unsplash.com/photo-1587826080306-8b3f04d294ef?w=400',
        stock: 70
    },
    {
        title: 'External SSD 1TB',
        description: 'Portable 1TB external SSD with USB 3.2 Gen 2 speeds up to 1050MB/s.',
        price: 129.99,
        imageUrl: 'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=400',
        stock: 35
    },
    {
        title: 'Ergonomic Office Chair',
        description: 'Adjustable ergonomic office chair with lumbar support.',
        price: 299.99,
        imageUrl: 'https://images.unsplash.com/photo-1505843490570-65c3ec6a00b8?w=400',
        stock: 8
    },
    {
        title: 'Smartphone Gimbal',
        description: '3-axis smartphone gimbal stabilizer with auto-tracking.',
        price: 119.99,
        imageUrl: 'https://images.unsplash.com/photo-1603182133664-a53e0d94cd9d?w=400',
        stock: 20
    },
    {
        title: 'Desk Lamp LED',
        description: 'Dimmable LED desk lamp with wireless charging base.',
        price: 44.99,
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
        stock: 55
    },
    {
        title: 'Gaming Controller',
        description: 'Wireless gaming controller with rumble vibration and 40-hour battery.',
        price: 64.99,
        imageUrl: 'https://images.unsplash.com/photo-1600086827875-a63b01f1335c?w=400',
        stock: 40
    },
    {
        title: 'USB Microphone',
        description: 'Cardioid condenser USB microphone for streaming and podcasting.',
        price: 99.99,
        imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400',
        stock: 22
    }
];

const seedDB = async () => {
    try {
        // Seed admin user if no users exist
        const userCount = await User.countDocuments();
        if (userCount === 0) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);
            await User.create({
                name: 'Admin',
                email: 'admin@admin.com',
                password: hashedPassword,
                role: 'admin'
            });
            console.log('Seeded default admin user: admin@admin.com / admin123');
        }

        // Seed sample products if none exist, or add any new ones
        const productCount = await Product.countDocuments();
        if (productCount === 0) {
            await Product.insertMany(sampleProducts);
            console.log(`Seeded ${sampleProducts.length} sample products`);
        } else if (productCount < sampleProducts.length) {
            const existingTitles = (await Product.find({}).select('title')).map(p => p.title);
            const missing = sampleProducts.filter(p => !existingTitles.includes(p.title));
            if (missing.length > 0) {
                await Product.insertMany(missing);
                console.log(`Added ${missing.length} more sample products`);
            }
        }
    } catch (error) {
        console.error('Seed error:', error.message);
    }
};

module.exports = seedDB;