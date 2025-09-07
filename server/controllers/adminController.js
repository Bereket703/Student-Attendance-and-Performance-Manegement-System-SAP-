// controllers/adminController.js
const updateAdmin = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const updateData = {};
    if (fullName) updateData.fullName = fullName;
    if (email) updateData.email = email;
    if (password) updateData.password = await bcrypt.hash(password, 10);

    const updatedAdmin = await Admin.findByIdAndUpdate(
      req.user.id, // from verifyUser middleware
      updateData,
      { new: true }
    );

    res.json({ success: true, user: updatedAdmin });
  } catch (error) {
    res.status(500).json({ success: false, message: "Update failed" });
  }
};
export {updateAdmin};