import express from "express"
import multer from "multer"
import cors from "cors"
import fs from "fs"

const app = express()
const upload = multer({ dest: "uploads/" })

app.use(cors())
app.use("/images", express.static("uploads"))

app.post("/upload", upload.single("image"), (req, res) => {

const file = req.file

const imageUrl = "http://38.49.214.125:3000/images/" + file.filename

res.json({
success: true,
url: imageUrl
})

})

app.listen(3000, () => {
console.log("server running")
})