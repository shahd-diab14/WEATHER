const request =require("request")
const forecast =(latitude , longtitude , callback)=>{ 
const url = "https://api.weatherapi.com/v1/current.json?key=17594c66491b4f709a8163521252811&q=" + latitude + "," + longtitude
request ({url , json : true}, (error , response)=>{
if(error){
        callback ("ERROR HAS OCCURED" , undefined)
    }else if(response.body.error){
   callback (response.body.error.message , undefined)
    }else{
       callback (undefined ,response.body.location.name + " it is : " + response.body.current.condition.text  + " and temp is: " + response.body.current.temp_c + " and lat is: " + response.body.location.lat + " and lon is: " + response.body.location.lon )
    }
}) 
}
module.exports = forecast
