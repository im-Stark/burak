import dotenv from 'dotenv';
dotenv.config();
import app from './app'
import mongoose  from 'mongoose';
//TCP connection
mongoose.connect(process.env.MONGO_URL as string, {})
.then((data) =>{
    console.log("MongoDB connection succedd")
    const PORT = process.env.PORT ?? 3003;
    app.listen(PORT, () =>{
        console.info(`This is running in PORT: ${PORT}`);
        console.info(`Admin project is running on http://localhost:${PORT}/admin \n` )
    })
})
.catch((err) =>{
    console.log("ERROR on connection to MONGODB")
})

