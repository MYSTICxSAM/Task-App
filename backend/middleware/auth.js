import jwt from "jsonwebtoken";

export default function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    const decoded = jwt.verify(token, "SECRET123");
    req.user = decoded; // { id: userId }
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
}
