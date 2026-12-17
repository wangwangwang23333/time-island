const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const html=fs.readFileSync('index.html','utf8')
const files=JSON.parse(html.match(/const files=(\[.*?\]),out=/)[1])
assert(files.length>0 && files.length===new Set(files).size)
assert(!/data:image\/.{0,20}base64|#album=[a-zA-Z0-9_-]{43}|id="pack"|BEGIN [A-Z0-9 ]*PRIVATE KEY/.test(html),'Unexpected inline pack or key')
for (const name of files) {
  assert(/^[a-f0-9]{28}$/.test(name))
  const file='album/'+name+'.bin'
  assert(fs.lstatSync(file).isFile())
  const encrypted=fs.readFileSync(file)
  assert(encrypted.length>28)
  assert.equal(crypto.createHash('sha256').update(encrypted).digest('hex').slice(0,28),name)
}
console.log('Verified '+files.length+' encrypted blocks.')
