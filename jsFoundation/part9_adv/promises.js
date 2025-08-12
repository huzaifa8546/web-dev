function fetchData(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
          let success = true;
          if(success){
            resolve("DATA FETCHED SUCCESFULLY")
          }else{
            reject("ERROR FETCHING DATA");
          }
        }, 3000);
    });
}

fetchData()
  .then((data) => {
    console.log(data);
    return data.toLowerCase();
  })
  .then((value) => {
    console.log(value);
    
  })
  .catch((error) => console.log(error));