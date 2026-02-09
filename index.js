import express from "express";
import pg from "pg";

const app = express();
const port = 3000;

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "pet profile",
  password: "Admin",
  port: 5432,
});

db.connect();


app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));  
app.set("view engine", "ejs");



app.get("/", (req, res) => {
  res.redirect("/pets");
});


app.get("/admin", (req, res) => {
  res.render("admin");
});


app.post("/add-pet", async (req, res) => {
  const { name, species, age, favorite_food, category } = req.body;

  await db.query(
    "INSERT INTO pets (name, species, age, favorite_food, category) VALUES ($1,$2,$3,$4,$5)",
    [name, species, age, favorite_food, category]
  );

  res.redirect("/pets"); 
});


app.get("/pets", async (req, res) => {
  const result = await db.query("SELECT * FROM pets");
                
  res.render("pets", { pets: result.rows });
});


app.get("/pet/:id", async (req, res) => {
  const result = await db.query(
    "SELECT * FROM pets WHERE id = $1",
    [req.params.id]
  );

  res.render("pet-profile", { pet: result.rows[0] });
});
//for delete //
app.post("/delete-pet/:id", async(req,res)=>{
  const id = req.params.id;
  await db.query(
    "delete from pets where id = $1",
    [req.params.id]
  );
  res.redirect("/pets");
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
