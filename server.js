const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Simple JSON file database
const DB_FILE = path.join(__dirname, 'checkins.json');

function loadDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    }
  } catch (error) {
    console.error('Error loading database:', error);
  }
  return { checkins: [], nextId: 1 };
}

function saveDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes

// Get all check-ins (for dashboard)
app.get('/api/checkins', (req, res) => {
  try {
    const db = loadDB();
    // Sort: waiting first, then loading, then complete, then by time
    const sorted = db.checkins.sort((a, b) => {
      const statusOrder = { waiting: 1, loading: 2, complete: 3 };
      if (statusOrder[a.status] !== statusOrder[b.status]) {
        return statusOrder[a.status] - statusOrder[b.status];
      }
      return new Date(b.created_at) - new Date(a.created_at);
    });
    res.json(sorted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get today's check-ins only
app.get('/api/checkins/today', (req, res) => {
  try {
    const db = loadDB();
    const today = new Date().toISOString().split('T')[0];
    const todayCheckins = db.checkins.filter(c => c.date === today);
    // Sort: waiting first, then loading, then complete
    const sorted = todayCheckins.sort((a, b) => {
      const statusOrder = { waiting: 1, loading: 2, complete: 3 };
      if (statusOrder[a.status] !== statusOrder[b.status]) {
        return statusOrder[a.status] - statusOrder[b.status];
      }
      return new Date(b.created_at) - new Date(a.created_at);
    });
    res.json(sorted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new check-in (driver submits form)
app.post('/api/checkins', (req, res) => {
  try {
    const db = loadDB();
    const {
      date,
      carrier,
      customer,
      num_pallets,
      destination,
      appt_time,
      pickup_number,
      driver_phone,
      in_time
    } = req.body;

    const newCheckin = {
      id: db.nextId++,
      date,
      carrier,
      customer,
      num_pallets,
      destination,
      appt_time,
      pickup_number,
      driver_phone,
      in_time,
      door_number: '',
      operator: '',
      start_time: '',
      out_time: '',
      status: 'waiting',
      created_at: new Date().toISOString()
    };

    db.checkins.push(newCheckin);
    saveDB(db);

    res.json({
      success: true,
      id: newCheckin.id,
      message: 'Check-in successful!'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update check-in (manager assigns door, marks loaded, etc.)
app.put('/api/checkins/:id', (req, res) => {
  try {
    const db = loadDB();
    const id = parseInt(req.params.id);
    const checkinIndex = db.checkins.findIndex(c => c.id === id);

    if (checkinIndex === -1) {
      return res.status(404).json({ error: 'Check-in not found' });
    }

    // Update fields that were provided
    const updates = req.body;
    Object.keys(updates).forEach(key => {
      if (updates[key] !== undefined) {
        db.checkins[checkinIndex][key] = updates[key];
      }
    });

    saveDB(db);
    res.json({ success: true, message: 'Updated successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a check-in
app.delete('/api/checkins/:id', (req, res) => {
  try {
    const db = loadDB();
    const id = parseInt(req.params.id);
    db.checkins = db.checkins.filter(c => c.id !== id);
    saveDB(db);
    res.json({ success: true, message: 'Deleted successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Export to CSV
app.get('/api/export', (req, res) => {
  try {
    const db = loadDB();
    const headers = ['Date', 'Carrier', 'Customer', '# of Pallets', 'Destination', 'Appt. Time', 'Pick-up Number', 'Driver Phone #', 'Door #', 'Operator', 'In Time', 'Start Time', 'Out Time', 'Status'];
    const rows = db.checkins.map(c => [
      c.date,
      c.carrier,
      c.customer,
      c.num_pallets,
      c.destination,
      c.appt_time,
      c.pickup_number,
      c.driver_phone,
      c.door_number,
      c.operator,
      c.in_time,
      c.start_time,
      c.out_time,
      c.status
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.map(cell => `"${cell || ''}"`).join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=checkins.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Serve driver form at root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve dashboard
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
  ==========================================
  Jillimay Truck Check-In System is running!
  ==========================================

  Driver Check-In Form: http://localhost:${PORT}
  Manager Dashboard:    http://localhost:${PORT}/dashboard

  To access from tablet, use your computer's IP address:
  Example: http://192.168.1.100:${PORT}
  `);
});
