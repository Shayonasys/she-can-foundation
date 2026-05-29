const Admin = require("../models/Admin");

const seedAdmin = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || "Admin";

  if (!email || !password) {
    console.warn("Admin credentials not set — skipping seed");
    return;
  }

  const exists = await Admin.findOne({ email });

  if (!exists) {
    await Admin.create({ name, email, password, role: "admin" });
    console.log(`Default admin created: ${email}`);
  }
};

module.exports = seedAdmin;
