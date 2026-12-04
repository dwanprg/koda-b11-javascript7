function showQueue(name, time) {
  return new Promise((resolve, reject) => {
    if (!name || typeof time !== "number") {
      reject("invalid name and time.!");
    }
    setTimeout(() => {
      console.log(name);
      resolve();
    }, time);
  });
}
showQueue("john", 1500)
  .then(() => {
    return showQueue("Ed", 2000);
  })
  .then(() => {
    return showQueue("jane", 500);
  })
  .catch((err) => {
    console.error(err);
  });
