const app = require("./src/app");
app.listen(3000,()=>{
    console.log("oooonpx ")
})

require('dotenv').config();
const moongose = require("./src/config/database")




moongose();