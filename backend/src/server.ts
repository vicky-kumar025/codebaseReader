import app from "./app";
import { dbConnect } from "./config/dbConnect.config";

const port = process.env.PORT || 4000


dbConnect()
app.listen(port,()=>{
    console.log(`server is running at port no: ${port}`)
})