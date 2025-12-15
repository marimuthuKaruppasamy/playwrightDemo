const{test,expect}=require('@playwright/test')
const { json } = require('stream/consumers')
const login=require('../pages/login.js')
const testData=JSON.parse((JSON.stringify(require('../Testdata.json'))))


test("Login page with pom",async({page})=>{

await page.goto("https://practicetestautomation.com/practice-test-login/");

const login1=new login(page);

await login1.login(testData.Username,testData.Password);




})

