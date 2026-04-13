const pool = require('../config/db');

// Get all items for current user
exports.getAllItems = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [items] = await connection.query(
      'SELECT * FROM items WHERE user_id = ? ORDER BY created_at DESC',
      [req.userId]
    );
    connection.release();

    res.json({
      message: '✅ Items fetched successfully',
      items,
    });
  } catch (error) {
    console.error('Get all items error:', error);
    res.status(500).json({ message: '❌ Error fetching items' });
  }
};

// Get single item
exports.getItem = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [item] = await connection.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );
    connection.release();

    if (item.length === 0) {
      return res.status(404).json({ message: '❌ Item not found' });
    }

    res.json({
      message: '✅ Item fetched successfully',
      item: item[0],
    });
  } catch (error) {
    console.error('Get item error:', error);
    res.status(500).json({ message: '❌ Error fetching item' });
  }
};

// Create item
exports.createItem = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({ message: '⚠️ Title is required' });
    }

    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO items (user_id, title, description, status) VALUES (?, ?, ?, ?)',
      [req.userId, title, description || null, status || 'active']
    );
    connection.release();

    res.status(201).json({
      message: '✅ Item created successfully',
      itemId: result.insertId,
    });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ message: '❌ Error creating item' });
  }
};

// Update item
exports.updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({ message: '⚠️ Title is required' });
    }

    const connection = await pool.getConnection();

    // Check if item belongs to user
    const [item] = await connection.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (item.length === 0) {
      connection.release();
      return res.status(404).json({ message: '❌ Item not found' });
    }

    // Update item
    await connection.query(
      'UPDATE items SET title = ?, description = ?, status = ? WHERE id = ?',
      [title, description || null, status || 'active', id]
    );
    connection.release();

    res.json({ message: '✅ Item updated successfully' });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ message: '❌ Error updating item' });
  }
};

// Delete item
exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    const connection = await pool.getConnection();

    // Check if item belongs to user
    const [item] = await connection.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (item.length === 0) {
      connection.release();
      return res.status(404).json({ message: '❌ Item not found' });
    }

    // Delete item
    await connection.query('DELETE FROM items WHERE id = ?', [id]);
    connection.release();

    res.json({ message: '✅ Item deleted successfully' });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ message: '❌ Error deleting item' });
  }
};

// Get stats
exports.getStats = async (req, res) => {
  try {
    const connection = await pool.getConnection();

    const [stats] = await connection.query(
      `SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed
      FROM items WHERE user_id = ?`,
      [req.userId]
    );
    connection.release();

    res.json({
      message: '✅ Stats fetched successfully',
      stats: stats[0],
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: '❌ Error fetching stats' });
  }
};
