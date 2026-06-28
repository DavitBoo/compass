import mongoose from 'mongoose';

export async function conectarDB(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI no definida en .env');
  await mongoose.connect(uri);
  console.log('MongoDB conectado');
}
