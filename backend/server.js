// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const applicationRoutes = require("./routes/applicationRoutes");


// const app = express();

// connectDB();

// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", authRoutes);
// app.use("/api/applications", applicationRoutes);

// app.listen(5000, () =>
//   console.log("Server running on port 5000")
// );

// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const passport = require("passport");           
// require("./config/passport");                  

// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const applicationRoutes = require("./routes/applicationRoutes");

// const app = express();

// connectDB();

// app.use(cors());
// app.use(express.json());

// app.use(passport.initialize());                 

// app.use("/api/auth", authRoutes);
// app.use("/api/applications", applicationRoutes);

// app.listen(5000, () =>
//   console.log("Server running on port 5000")
// );

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");   // ⭐ ADD
const passport = require("passport");

require("./config/passport");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

connectDB();

app.use(cors({
  origin: "http://localhost:3000", // frontend url
  credentials: true
}));

app.use(express.json());

/* ✅ SESSION MIDDLEWARE */
app.use(
  session({
    secret: "jobtrackersecret", // any random string
    resave: false,
    saveUninitialized: false,
  })
);

/* ✅ PASSPORT MIDDLEWARE */
app.use(passport.initialize());
app.use(passport.session());     // ⭐ VERY IMPORTANT

app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

app.listen(5000, () =>
  console.log("Server running on port 5000")
);