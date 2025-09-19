const franc = require('franc')
const langs = require('langs')
const colors = require('colors')
const input = process.argv[2];

langCode  = franc(input)
if(langCode == 'und'){
    console.log('try something else'.red)
}else{
    language = langs.where(3, langCode)
    console.log(`Our best guess is: ${language.name}`.green)
}
