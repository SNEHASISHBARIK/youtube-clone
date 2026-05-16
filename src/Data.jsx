export const API_KEY ='AIzaSyDHlx-02DbAnWit4OJO-OuW7Ip0cHM2lHk';

export const value_converter= (value)=>{
    if(value>=1000000){
        return  Math.floor(value/1000000)+"M";
    }
    else if(value>=1000){
        return Math.floor(value/1000)+"K";
    }
    else{
        return value;
    }
    
    

}