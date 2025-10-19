
import express, { json } from "express";
import cors from "cors"
import { cachetron,updateCacheConfig } from "cachetron";
import generateCacheData  from "./traffic.js";

const app = express();
app.use(cors())
app.use(json())
const {cacheData,keyArr}=generateCacheData(50)

export const cache = new Proxy(
  {},
  {
    get(_, prop) {
      const instance = cachetron(); 
      return instance[prop].bind(instance);
    },
  }
);

app.get("/", async (req, res) => {
  res.send("This is a simple cache server using cachetron");
});

app.post("/cache/admin/config",(req,res)=>{
try {
    updateCacheConfig(req.body)
  res.send("updated config")
} catch (error) {
  console.log("error",error)
}
})

app.post("/set", async (req, res) => {
  const { key, value, ttl } = req.body;
  if (!key || !value) return res.status(400).send("Missing 'key' or 'value' in request body");
  if (ttl) {
    await cache.set(key, value, ttl);
  } else {
    await cache.set(key, value);
  }

  res.send(`Set ${key} = ${JSON.stringify(value)}${ttl ? ` (TTL: ${ttl}s)` : ""}`);
});

app.get("/set/test",async(req,res)=>{
    const {key,value,ttl}=getRandomCacheElement(cacheData);
    await cache.set(key, value, ttl);
    res.send(`Set ${key} = ${JSON.stringify(value)}${ttl ? ` (TTL: ${ttl}s)` : ""}`);
})
app.get("/get/test",async(req,res)=>{
    const key =getRandomCacheElement(keyArr);
     const value = await cache.get(key);
    res.send(`get ${key} -> ${value}}`);
})

function getRandomCacheElement(arr) {
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}
const PORT = 3001;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
