import express from "express"
import multer from "multer"
import cors from "cors"
import fs from "fs"
import crypto from "crypto"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "database.json");

const app = express()
const upload = multer({ dest: "uploads/" })

app.use(cors())
app.use(express.json())
app.use(express.static(__dirname)); 
app.use("/images", express.static(path.join(__dirname, "uploads")));

// Veritabanını dosyadan yükle
let shelbyRegistry = [];
if (fs.existsSync(DB_PATH)) {
    try {
        shelbyRegistry = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
    } catch (e) { shelbyRegistry = []; }
}

app.post("/upload", upload.single("image"), (req, res) => {
    if (!req.file) return res.status(400).json({ success: false });

    const fileBuffer = fs.readFileSync(req.file.path);
    const fileHash = crypto.createHash('sha256').update(fileBuffer).digest('hex');
    const timestamp = new Date().toLocaleString('tr-TR');
    const shelbyID = `SHL-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const record = {
        id: shelbyID,
        hash: fileHash,
        timestamp: timestamp,
        url: `http://38.49.214.125:3000/images/${req.file.filename}`
    };

    shelbyRegistry.push(record);
    fs.writeFileSync(DB_PATH, JSON.stringify(shelbyRegistry, null, 2));

    res.json({
        success: true,
        url: record.url,
        shelbyProof: { id: shelbyID, hash: fileHash, timestamp: timestamp }
    });
});

// KRİTİK NOKTA: Burası frontend'deki hatayı çözer
app.get("/verify/:id", (req, res) => {
    const record = shelbyRegistry.find(r => r.id === req.params.id);
    if (record) {
        res.json({ success: true, data: record });
    } else {
        res.status(404).json({ success: false, message: "ID not found" });
    }
});

app.listen(3000, "0.0.0.0", () => {
    console.log("🚀 Shelby Host + Verify System Online!");
});
