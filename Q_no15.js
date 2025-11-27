function watchForStop() {
  setTimeout(() => {
    document.addEventListener("keydown", function onKey(event) {
      if (event.key === "s") {
        clearInterval(intervalId);    
        console.log("Countdown stopped by user.");
        document.removeEventListener("keydown", onKey);
      }
    });
  }, 0); 
}

watchForStop();
