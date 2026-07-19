import Profile from "../models/Profile.js";

export async function getProfile(_req, res) {
  try {
    let profile = await Profile.findOne().lean();
    if (!profile) {
      // Create default profile if none exists
      profile = await Profile.create({
        name: "Your Name",
        email: "your@email.com",
        bio: "Welcome to my portfolio",
        headline: "Developer",
      });
    }
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to fetch profile" });
  }
}

export async function updateProfile(req, res) {
  try {
    const { name, email, bio, headline, skills, social } = req.body;

    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({
        name: name || "Your Name",
        email: email || "your@email.com",
      });
    }

    if (name !== undefined) profile.name = name;
    if (email !== undefined) profile.email = email;
    if (bio !== undefined) profile.bio = bio;
    if (headline !== undefined) profile.headline = headline;
    if (skills !== undefined) profile.skills = skills;
    if (social !== undefined) profile.social = { ...profile.social, ...social };

    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to update profile" });
  }
}
