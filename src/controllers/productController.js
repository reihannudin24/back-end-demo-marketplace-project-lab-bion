const Product = require('../models/product');

// Ambil semua produk
// Route: GET /api/products
// Akses: Public (siapa saja bisa akses)
const getAllProducts = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const query = { isActive: true };

        // Filter berdasarkan kategori
        if (req.query.category) {
            query.category = req.query.category;
        }

        // Filter produk unggulan
        if (req.query.featured === 'true') {
            query.isFeatured = true;
        }

        // Filter berdasarkan rentang harga
        if (req.query.minPrice || req.query.maxPrice) {
            query.price = {};
            if (req.query.minPrice) query.price.$gte = parseFloat(req.query.minPrice);
            if (req.query.maxPrice) query.price.$lte = parseFloat(req.query.maxPrice);
        }

        // Cari berdasarkan nama atau deskripsi
        if (req.query.search) {
            query.$or = [
                { name: { $regex: req.query.search, $options: 'i' } },
                { description: { $regex: req.query.search, $options: 'i' } }
            ];
        }

        // Filter berdasarkan penjual
        if (req.query.seller) {
            query.seller = req.query.seller;
        }

        // Opsi pengurutan
        let sort = { createdAt: -1 };
        if (req.query.sort) {
            switch (req.query.sort) {
                case 'price_asc':
                    sort = { price: 1 };
                    break;
                case 'price_desc':
                    sort = { price: -1 };
                    break;
                case 'rating':
                    sort = { 'ratings.average': -1 };
                    break;
                case 'newest':
                    sort = { createdAt: -1 };
                    break;
            }
        }

        const products = await Product.find(query)
            .populate('seller', 'name email')
            .skip(skip)
            .limit(limit)
            .sort(sort);

        const total = await Product.countDocuments(query);

        res.status(200).json({
            success: true,
            data: products,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        next(error);
    }
};

// Ambil detail satu produk
// Route: GET /api/products/:id
// Akses: Public (siapa saja bisa akses)
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate('seller', 'name email phone');

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        next(error);
    }
};

// Buat produk baru
// Route: POST /api/products
// Akses: Private (harus login)
const createProduct = async (req, res, next) => {
    try {
        const { name, description, price, stock, category, images, isFeatured } = req.body;

        const product = await Product.create({
            name,
            description,
            price,
            stock,
            category,
            images: images || [],
            isFeatured: isFeatured || false,
            seller: req.user.id
        });

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: product
        });
    } catch (error) {
        next(error);
    }
};

// Update produk
// Route: PUT /api/products/:id
// Akses: Private (pemilik produk atau admin)
const updateProduct = async (req, res, next) => {
    try {
        let product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        // Cek kepemilikan produk, kecuali admin
        if (product.seller.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this product'
            });
        }

        const { name, description, price, stock, category, images, isActive, isFeatured } = req.body;

        product = await Product.findByIdAndUpdate(
            req.params.id,
            { name, description, price, stock, category, images, isActive, isFeatured },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            data: product
        });
    } catch (error) {
        next(error);
    }
};

// Hapus produk
// Route: DELETE /api/products/:id
// Akses: Private (pemilik produk atau admin)
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        // Cek kepemilikan produk, kecuali admin
        if (product.seller.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this product'
            });
        }

        await Product.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

// Ambil produk milik saya
// Route: GET /api/products/my-products
// Akses: Private (harus login)
const getMyProducts = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const products = await Product.find({ seller: req.user.id })
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });

        const total = await Product.countDocuments({ seller: req.user.id });

        res.status(200).json({
            success: true,
            data: products,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        next(error);
    }
};

// Ambil produk unggulan
// Route: GET /api/products/featured
// Akses: Public (siapa saja bisa akses)
const getFeaturedProducts = async (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 8;

        const products = await Product.find({ isActive: true, isFeatured: true })
            .populate('seller', 'name')
            .limit(limit)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: products
        });
    } catch (error) {
        next(error);
    }
};

// Ambil produk terbaru
// Route: GET /api/products/newest
// Akses: Public (siapa saja bisa akses)
const getNewestProducts = async (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 8;

        const products = await Product.find({ isActive: true })
            .populate('seller', 'name')
            .limit(limit)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: products
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getMyProducts,
    getFeaturedProducts,
    getNewestProducts
};
