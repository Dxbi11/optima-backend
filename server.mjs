import express from 'express';
import cors from 'cors';
import { PrismaClient } from './generated/prisma/index.js';


const app = express();
const prisma = new PrismaClient();
app.use(cors());
app.use(express.json());

// --- Persona Endpoints ---
// Get all personas
app.get('/personas', async (req, res) => {
  const personas = await prisma.persona.findMany();
  res.json(personas);
});

// Get one persona by ID
app.get('/personas/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const persona = await prisma.persona.findUnique({ where: { id } });
  if (!persona) return res.status(404).json({ error: 'Persona not found' });
  res.json(persona);
});

// Create a new persona
app.post('/personas', async (req, res) => {
  try {
    const persona = await prisma.persona.create({ data: req.body });
    res.status(201).json(persona);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update persona
app.put('/personas/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const persona = await prisma.persona.update({ where: { id }, data: req.body });
    res.json(persona);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete persona
app.delete('/personas/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.persona.delete({ where: { id } });
    res.json({ message: 'Persona deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// --- Matrimonio Endpoints ---
// Get all matrimonios
app.get('/matrimonios', async (req, res) => {
  const matrimonios = await prisma.matrimonio.findMany({
    include: {
      novio: true,
      novia: true,
      testigo1: true,
      testigo2: true
    }
  });
  res.json(matrimonios);
});

// Get one matrimonio by ID
app.get('/matrimonios/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const matrimonio = await prisma.matrimonio.findUnique({
    where: { id },
    include: {
      novio: true,
      novia: true,
      testigo1: true,
      testigo2: true
    }
  });
  if (!matrimonio) return res.status(404).json({ error: 'Matrimonio not found' });
  res.json(matrimonio);
});

// Create a new matrimonio
app.post('/matrimonios', async (req, res) => {
  try {
    const matrimonio = await prisma.matrimonio.create({ data: req.body });
    res.status(201).json(matrimonio);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update matrimonio
app.put('/matrimonios/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const matrimonio = await prisma.matrimonio.update({ where: { id }, data: req.body });
    res.json(matrimonio);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete matrimonio
app.delete('/matrimonios/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.matrimonio.delete({ where: { id } });
    res.json({ message: 'Matrimonio deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
