const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'data.sqlite');
const INIT_FILE = path.join(__dirname, 'init.sql');

if (!fs.existsSync(DB_FILE) && fs.existsSync(INIT_FILE)) {
  const initSql = fs.readFileSync(INIT_FILE, 'utf-8');
  const tmp = new sqlite3.Database(DB_FILE);
  tmp.exec(initSql, (err) => {
    if (err) console.error("DB init error:", err);
    else console.log("✅ Database initialized from init.sql");
    tmp.close();
  });
}

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public'), { index: 'index.html' }));

const db = new sqlite3.Database(DB_FILE);
function get(sql, params=[]) { return new Promise((res,rej)=> db.get(sql, params, (err,row)=> err?rej(err):res(row))); }

const sessions = new Map();

app.post('/api/login', async (req,res)=>{
  let {username,password} = req.body||{};
  username=(username||'').trim(); password=(password||'').trim();
  if(username.toLowerCase()==='admin' && password==='admin'){
    const t=crypto.randomBytes(24).toString('hex');
    sessions.set(t,{user:'admin',role:'admin'});
    return res.json({ok:true,user:'admin',role:'admin',token:t});
  }
  const emp=await get(`SELECT * FROM employees WHERE name=?`,[username]);
  if(emp && emp.pass && emp.pass===password){
    const t=crypto.randomBytes(24).toString('hex');
    sessions.set(t,{user:emp.name,role:emp.role||'employee',empId:emp.id});
    return res.json({ok:true,user:emp.name,role:emp.role||'employee',token:t});
  }
  res.status(401).json({ok:false,error:'INVALID_CREDENTIALS'});
});

app.listen(PORT,()=>console.log("Salon15 Pro9 Full System running on port "+PORT));
