import mongoose from "mongoose";

const ProfileSchema = new mongoose.Schema({
  userId: { 
    type: String, 
    required: true, 
    unique: true 
  },
  bio: { 
    type: String, 
    default: "" 
  },
  phone: { 
    type: String  
  },
  gender: { 
    type: String, 
    enum: ["Male", "Female", "Other"]  
  },
  imageUrl: { 
    type: String  
  },
  preferences: {
    music: { 
        type: Boolean, 
        default: false 
    },
    smoking: { 
        type: Boolean, 
        default: false 
    },
    pets: { 
        type: Boolean, 
        default: false 
    }
  }
}, { timestamps: true });

const ProfileModel =  mongoose.model("Profile", ProfileSchema);

export default ProfileModel;