import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected:', conn.connection.host);
    return conn;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    console.log('\n📝 Please configure MongoDB:');
    console.log('   Option 1: Use MongoDB Atlas');
    console.log('   Option 2: Use local MongoDB (mongodb://localhost:27017/money-manager)');
    console.log('   Update .env file with your MONGODB_URI\n');
    // Allow server to start even without DB for development
    console.log('⚠️  Starting server without database connection...');
  }
};

export default connectDB;
