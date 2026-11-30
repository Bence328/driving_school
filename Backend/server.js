require("dotenv").config({ quiet: true });

const { app } = require("./app");

require("./api/db");

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => 
{
    console.log(`Server started listening on port ${PORT}`);
});