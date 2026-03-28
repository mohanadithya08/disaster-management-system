let map;
let userLat = null;
let userLng = null;
let userMarker = null;

/* ---------------- MAP INITIALIZATION ---------------- */

function initMap(){

map = new google.maps.Map(document.getElementById("map"),{
zoom:5,
center:{lat:20.5937,lng:78.9629}
});

if(navigator.geolocation){

navigator.geolocation.watchPosition(position=>{

userLat = position.coords.latitude;
userLng = position.coords.longitude;

const pos = {lat:userLat,lng:userLng};

map.setCenter(pos);
map.setZoom(12);

if(userMarker){

userMarker.setPosition(pos);

}else{

userMarker = new google.maps.Marker({
position:pos,
map:map,
title:"Your Location",
icon:"http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
});

}

});

}

/* load incidents from database */

loadIncidents();

}

/* ---------------- LOAD INCIDENTS ---------------- */

async function loadIncidents(){

try{

const res = await fetch("http://localhost:5000/api/incidents/all");
const data = await res.json();

data.forEach(i=>{

if(i.lat && i.lng){

new google.maps.Marker({
position:{lat:i.lat,lng:i.lng},
map:map,
title:i.type,
icon:"http://maps.google.com/mapfiles/ms/icons/red-dot.png"
});

}

});

}catch(err){

console.log("Error loading incidents",err);

}

}

/* ---------------- EMAIL FUNCTION ---------------- */

function sendEmail(name,phone,type,severity,location){

emailjs.send("service_zetb17e","template_2590j0l",{

name:name,
phone:phone,
type:type,
severity:severity,
location:location

})
.then(function(){

console.log("Email Sent Successfully");

},function(error){

console.log("Email Failed",error);

});

}

/* ---------------- SEND INCIDENT TO SERVER ---------------- */

async function postIncident(payload){

try{

const res = await fetch("http://localhost:5000/api/incidents/report",{

method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(payload)

});

if(res.ok){

alert("Incident Reported Successfully");

/* send email alert */

sendEmail(
payload.name,
payload.phone,
payload.type,
payload.severity,
payload.location
);

return true;

}else{

alert("Failed to report incident");

}

}catch(err){

alert("Server error");
console.log(err);

}

return false;

}

/* ---------------- REPORT FORM ---------------- */

document.getElementById("reportForm")
.addEventListener("submit", async (e)=>{

e.preventDefault();

if(userLat===null || userLng===null){

alert("Waiting for GPS location...");
return;

}

const mapLink =
`https://www.google.com/maps?q=${userLat},${userLng}`;

const payload = {

name:document.getElementById("name").value,
phone:document.getElementById("phone").value,
type:document.getElementById("type").value,
severity:document.getElementById("severity").value,
location:mapLink,
lat:userLat,
lng:userLng

};

const success = await postIncident(payload);

if(success){

document.getElementById("reportForm").reset();

}

});

/* ---------------- SOS BUTTON ---------------- */

async function sendSOS(){

if(userLat===null || userLng===null){

alert("Getting your location...");
return;

}

const mapLink =
`https://www.google.com/maps?q=${userLat},${userLng}`;

const payload = {

name:"SOS User",
phone:"9876543210",
type:"SOS Emergency",
severity:"High",
location:mapLink,
lat:userLat,
lng:userLng

};

await postIncident(payload);

}