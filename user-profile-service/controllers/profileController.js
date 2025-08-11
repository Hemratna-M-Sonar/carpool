import {createOrUpdateProfile, getProfileByUserId, deleteProfile} from "../services/profileService.js";
import axios from "axios";

export const getCompleteProfile = async (req, res) => {
  const userId = req.user.id; // From auth middleware
  try {
    const profile = await getProfileByUserId(userId);
    const { data: userData } = await axios.get(`${process.env.AUTH_SERVICE_URL}/user/${userId}`);
    res.status(200).json({ user: userData, profile });
  } catch (err) {
    res.status(500).json({ error: "Could not fetch profile" });
  }
};

export const upsertProfile = async (req, res) => {
  const userId = req.user.id;
  try {
    const updated = await createOrUpdateProfile({ ...req.body, userId });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Could not update profile" });
  }
};

export const deleteProfile = async (req, res) => {
  const userId = req.user.id;
  try {
    await deleteProfile(userId);
    res.json({ message: "Profile deleted" });
  } catch (err) {
    res.status(500).json({ error: "Could not delete profile" });
  }
};


