function showQueue(name, time) {
  return new Promise((resolve, reject) => {
    if (!name || typeof time !== "number") {
      reject("invalid name and time.!");
      return;
    }
    setTimeout(() => {
      resolve(name);
    }, time);
  });
}
function syncShowQueue() {
  showQueue("john", 1500)
    .then((result) => {
      console.log(result);
      return showQueue("Ed", 2000);
    })
    .then((result) => {
      console.log(result);
      return showQueue("jane", 500);
    })
    .then((result) => {
      console.log(result);
    })
    .catch((err) => {
      console.error(err);
    });
}

//async-await
async function asyncShowQueue() {
  try {
    await showQueue("john", 1500);
    await showQueue("ed", 2000);
    await showQueue("jane", 500);
  } catch (err) {
    console.error(err);
  }
}
syncShowQueue();
// asyncShowQueue();
