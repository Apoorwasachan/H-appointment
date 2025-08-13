import mongoose from "mongoose";

export const dbConnection = () => {
  // console.log('MONGO_URI=', process.env.MONGO_URI);
  mongoose
    .connect(process.env.MONGO_URL, {
      dbName: "hospital_mangement_system",
    })
    .then(() => {
      console.log("Connected to database!");
    })
    .catch((err) => {
      console.log("Some error occured while connecting to database:", err);
    });
};
