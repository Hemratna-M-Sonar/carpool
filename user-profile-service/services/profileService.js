import Profile from '../models/profileModel.js'
export const createOrUpdateProfile = async (data) => {
  const existing = await Profile.findOne({ userId: data.userId });
  if (existing) {
    return Profile.findOneAndUpdate({ userId: data.userId }, data, { new: true });
  }
  return Profile.create(data);
};

export const getProfileByUserId = async (userId) => {
  return Profile.findOne({ userId });
};

export const deleteProfile = async (userId) => {
  return Profile.findOneAndDelete({ userId });
};