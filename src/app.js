import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()   // app is aninstance of express aplication with the help of app we can create routes, middleware, and other functionalities of the express application. (like get,post,use etc)
 
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true   // Allow the browser to include credentials such as cookies and certain authentication information in cross-origin requests.
}))

app.use(express.json({limit: "16kb"}))   //Its job is to parse incoming HTTP requests containing JSON data. Express needs to parse that JSON so your application can conveniently access it through: req.body
app.use(express.urlencoded({extended: true, limit: "16kb"}))   //Parse incoming requests with url
app.use(express.static("public"))   //Serve static files from the public directory
app.use(cookieParser())

export { app }