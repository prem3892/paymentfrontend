self.onmessage = function () {
  let total = 0;
  for (let i = 0; i < 1e9; i++) {
    total += i;
  }
  postMessage(total);
};
