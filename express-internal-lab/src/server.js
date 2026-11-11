import app from "./app.js";

const PORT = 5000;
app.listen(PORT,() => {
    console.log("Express server running on port",PORT)
})