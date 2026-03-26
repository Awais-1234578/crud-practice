const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_KEY);
        console.log('MongoDB connected');
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};



try{
	await.moongose.connect(process.env.mongodb_key)
	console.log()

}catch(error){
	console.error(err)
	console.log()
}

module.exports = connectDB;