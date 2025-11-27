const loadingId = setInterval(() => {
  console.log("Loading...");
}, 1000); 
setTimeout(() => {
  clearInterval(loadingId);    
  console.log("Loaded successfully!");
}, 5000); 
