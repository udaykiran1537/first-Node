
const mongoose = require("mongoose")
const connectDB = async () =>{
    await mongoose.connect("mongodb+srv://vappangiuday_db_user:Y5Nuk4xsP3MClCJf@cluster0.6jrzrm3.mongodb.net/?appName=Cluster0")
}

module.exports = connectDB