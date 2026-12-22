require('dotenv').config();
const express=require('express');
const nodemailer=require('nodemailer');
const cors=require('cors');
const app=express();
app.use(cors());app.use(express.json());app.use(express.static('public'));
const transporter=nodemailer.createTransport({service:'gmail',auth:{user:process.env.EMAIL_USER,pass:process.env.EMAIL_PASS}});
app.post('/api/quote',async(req,res)=>{
 const d=req.body;
 const specsText=`${d.detail1||''}, ${d.detail2||''}, ${d.detail3||''}${d.specs?', '+d.specs:''}`;
 try{
  await transporter.sendMail({from:process.env.EMAIL_USER,to:'omtechnologyinc@gmail.com',
   subject:`NEW QUOTE REQUEST: ${d.productType} - ${d.name}`,
   html:`<h2>New Quote Request</h2><p>Name: ${d.name}<br>Email: ${d.email}<br>Phone: ${d.phone}</p>
   <p>Item Requested: ${d.productType}<br>Use: ${d.useCase}<br>Brand: ${d.brand}<br>Budget: ${d.budget}<br>
   Specs Inputted: ${specsText}<br>Quantity: ${d.quantity}<br>Notes: ${d.notes}</p>
   <p>Prepare a quote and send it to ${d.email}</p>`});
  await transporter.sendMail({from:`"OM Technology Inc." <${process.env.EMAIL_USER}>`,to:d.email,
   subject:'OM Technology Inc. - Your Request Has Been Received',
   html:`<h2>Thank you, ${d.name}!</h2><p>Your request has been received and is now with our team.</p>
   <p><b>Item Requested:</b> ${d.productType}<br><b>Use:</b> ${d.useCase}<br><b>Brand:</b> ${d.brand}<br>
   <b>Specs Inputted:</b> ${specsText}<br><b>Quantity:</b> ${d.quantity}</p>
   <p>We are carefully assessing your requirements to ensure we recommend the best possible option for your needs and budget.</p>
   <p>Once your request has been carefully assessed, you will receive a personalised quote with images of the recommended options.</p>
   <p>We appreciate your patience and look forward to assisting you.</p><br>
   <p>OM Technology Inc. | 0734682760 | Reliability Meets Innovation<br>Every step of the way...</p>`});
  res.json({success:true});
 }catch(e){console.error(e);res.status(500).json({success:false,error:'Email failed. Check .env App Password'});}
});
app.listen(process.env.PORT||3000,()=>console.log('Running at http://localhost:3000'));