const apiURL = "https://api.open-meteo.com/v1/forecast?latude=21.1458&longitude=79.0882&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code,wind_speed_10m";


async function getData(){

    try{
    let resp = await fetch(apiURL);
    // console.log(resp)

    if(!resp.ok){
        throw new Error("Unable to fetch data!");
    }
    
    }catch(error){
        console.log(error.message)
}
};

getData();

