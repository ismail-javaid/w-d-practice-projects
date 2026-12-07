
require('dotenv').config();
const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const cors = require('cors');

const app = express();

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

app.use(cors());
app.use(express.json());


// Admin authentication middleware
const requireAdmin = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Authentication token is required'
            });
        }

        const token = authHeader.split(' ')[1];

        // Supabase access token verify karna
        const { data: { user }, error: authError } =
            await supabase.auth.getUser(token);

        if (authError || !user) {
            return res.status(401).json({
                message: 'Invalid or expired token'
            });
        }

        // Database mein user ka role check karna
        const { data: roleData, error: roleError } = await supabase
            .from('user_roles')
            .select('role')
            .eq('user_id', user.id)
            .maybeSingle();

        if (roleError) {
            return res.status(500).json({
                message: 'Unable to verify user role'
            });
        }

        if (!roleData || roleData.role !== 'admin') {
            return res.status(403).json({
                message: 'Admin access required'
            });
        }

        req.user = user;
        next();

    } catch (error) {
        res.status(500).json({
            message: 'Authentication failed'
        });
    }
};



app.get('/admin/me', requireAdmin, (req, res) => {
    res.json({
        message: 'Admin verified successfully',
        role: 'admin'
    });
});





app.get('/products', async (req, res) => {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true });

    if (error) {
        return res.status(500).json({ message: error.message });
    }

    res.json(data);
});




app.post('/products', requireAdmin, async (req, res) => {
    const { title, price } = req.body;

    if (
        typeof title !== 'string' ||
        !title.trim() ||
        price === undefined ||
        price === null ||
        price === '' ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0
    ) {
        return res.status(400).json({
            message: 'Valid title and price are required'
        });
    }

    const { data, error } = await supabase
        .from('products')
        .insert([
            {
                title: title.trim(),
                price: Number(price)
            }
        ])
        .select()
        .single();

    if (error) {
        return res.status(500).json({ message: error.message });
    }

    res.status(201).json({
        message: 'Product added successfully',
        product: data
    });
});




app.put('/products/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const { title, price } = req.body;

    if (
        !Number.isInteger(id) ||
        id <= 0 ||
        typeof title !== 'string' ||
        !title.trim() ||
        price === undefined ||
        price === null ||
        price === '' ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0
    ) {
        return res.status(400).json({
            message: 'Valid product ID, title and price are required'
        });
    }

    const { data, error } = await supabase
        .from('products')
        .update({
            title: title.trim(),
            price: Number(price)
        })
        .eq('id', id)
        .select()
        .single();

    if (error) {
        return res.status(error.code === 'PGRST116' ? 404 : 500).json({
            message: error.code === 'PGRST116'
                ? 'Product not found'
                : error.message
        });
    }

    res.json({
        message: 'Product updated successfully',
        product: data
    });
});





app.delete('/products/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Valid product ID is required'
        });
    }

    const { data, error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)
        .select()
        .single();

    if (error) {
        return res.status(error.code === 'PGRST116' ? 404 : 500).json({
            message: error.code === 'PGRST116'
                ? 'Product not found'
                : error.message
        });
    }

    res.json({
        message: 'Product deleted successfully',
        product: data
    });
});





app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
