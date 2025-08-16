import mongoose from "mongoose";

export const connectDb = async () => {
  try {
    await mongoose.connect(process.env.DB);
    console.log("Datatbase Connected!!"); 
  } catch (error) {
    console.log(error);
  }
};
